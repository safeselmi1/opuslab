import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICheckpointRepo } from "../../checkpoint/config/i-checkpoint.repo"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICompletedNodeRepo } from "../../completed_node/config/i-completed-node.repo"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IFollowUpSessionRepo } from "../../follow-up_session/config/i-follow-up-session.repo"
import { TEntity } from "../../graph/config/graph.domain"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { ICompletedCheckpointRepo } from "../config/i-completed-checkpoint.repo"
import {
  IStartCheckpointUseCase,
  StartCheckpointArgs,
  StartCheckpointResult,
} from "./i-start-checkpoint-use-case"

@Injectable()
export class StartCheckpointUseCase implements IStartCheckpointUseCase {
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.completedCheckpoint)
    private readonly completedCheckpointRepo: ICompletedCheckpointRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Repos.followUpSession)
    private readonly followUpSessionRepo: IFollowUpSessionRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: StartCheckpointArgs): Promise<StartCheckpointResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t("common.errors.path_not_enrolled"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCheckpoint = await this.checkpointRepo.getById({
      checkpointId: args.checkpointId,
    })

    if (!existingCheckpoint)
      return Left.create({
        code: "checkpoint_not_found" as const,
        message: await this.translator.t("common.errors.checkpoint_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.checkpointId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_not_in_path",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedTargetNode = await this.completedNodeRepo.get({
      entityId: args.checkpointId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (existingCompletedTargetNode)
      return Left.create({
        code: "path_item_completed" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_already_completed",
        ),
        status: HttpStatus.CONFLICT,
      })

    if (existingPathItem.prevItem) {
      const existingPreviousPathItem = await this.pathItemRepo.getById(
        existingPathItem.prevItem,
      )

      if (existingPreviousPathItem) {
        const existingCompletedPreviousNode = await this.completedNodeRepo.get({
          entityId: existingPreviousPathItem.entity,
          pathId: args.pathId,
          studentId: args.studentId,
        })

        if (
          !existingCompletedPreviousNode ||
          !existingCompletedPreviousNode.isCompleted
        )
          return Left.create({
            code: "previous_item_not_completed" as const,
            message: await this.translator.t(
              "common.errors.previous_item_not_completed",
            ),
            status: HttpStatus.BAD_REQUEST,
          })

        const [existingOngoingCohort] = await this.cohortRepo.list({
          pathId: args.pathId,
          status: "ongoing",
          studentId: args.studentId,
        })

        if (existingOngoingCohort) {
          const existingMaterial = await this.materialRepo.get({
            cohortId: existingOngoingCohort.cohortId,
            materialId: existingPreviousPathItem.entity,
          })

          if (existingMaterial) {
            const existingFollowUpSession =
              await this.followUpSessionRepo.getById(existingMaterial.material)

            if (
              existingFollowUpSession &&
              !["canceled", "done"].includes(existingFollowUpSession.status)
            )
              return Left.create({
                code: "follow-up_session_pending_or_ongoing" as const,
                message: await this.translator.t(
                  "common.errors.follow-up_session_pending_or_ongoing",
                ),
                status: HttpStatus.BAD_REQUEST,
              })
          }
        }
      }
    }

    const startedAt = new Date()
    await this.completedNodeRepo.save({
      endedAt: undefined,
      entity: args.checkpointId,
      entityType: TEntity.checkpoints,
      isCompleted: false,
      passedTime: 0,
      path: args.pathId,
      score: 0,
      startedAt,
      student: args.studentId,
    })

    await this.completedCheckpointRepo.save({
      checkpoint: args.checkpointId,
      isCompleted: false,
      passedTime: 0,
      path: args.pathId,
      score: 0,
      startedAt,
      student: args.studentId,
      submission: [],
      submittedAt: undefined,
    })

    await this.enrolledPathRepo.save({
      ...existingEnrolledPath,
      progressPointer: existingPathItem.pathItemId,
      updatedAt: new Date(),
    })

    await this.eventHub.send({
      activity: "start-checkpoint",
      createdAt: new Date(),
      payload: {
        checkpointId: args.checkpointId,
        pathId: args.pathId,
        studentId: args.studentId,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.checkpoint_started"),
      payload: {
        checkpointId: args.checkpointId,
        pathId: args.pathId,
        studentId: args.studentId,
      },
    })
  }
}
