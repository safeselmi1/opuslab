import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { isFileLink } from "../../../utils/is-file-link"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICompletedNodeRepo } from "../../completed_node/config/i-completed-node.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { Material } from "../../material/config/material.domain"
import { IMaterialSubmissionFeedbackRepo } from "../../material_feedback/i-material-submission-feedback.repo"
import { IMaterialSubmissionRepo } from "../../material_submission/i-material-submission.repo"
import { MaterialSubmission } from "../../material_submission/material-submission.domain"
import { ICompletedCheckpointRepo } from "../config/i-completed-checkpoint.repo"
import {
  IUploadCheckpointUseCase,
  UploadCheckpointArgs,
  UploadCheckpointResult,
} from "./i-upload-checkpoint-use-case"

@Injectable()
export class UploadCheckpointUseCase implements IUploadCheckpointUseCase {
  constructor(
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.completedCheckpoint)
    private readonly completedCheckpointRepo: ICompletedCheckpointRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Repos.materialSubmission)
    private readonly materialSubmissionRepo: IMaterialSubmissionRepo,
    @Inject(Repos.materialSubmissionFeedback)
    private readonly materialSubmissionFeedbackRepo: IMaterialSubmissionFeedbackRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: UploadCheckpointArgs): Promise<UploadCheckpointResult> {
    const existingCompletedNode = await this.completedNodeRepo.get({
      entityId: args.checkpointId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingCompletedNode)
      return Left.create({
        code: "checkpoint_not_started" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_not_started",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedCheckpoint = await this.completedCheckpointRepo.get({
      checkpointId: args.checkpointId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingCompletedCheckpoint)
      return Left.create({
        code: "checkpoint_not_started" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_not_started",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const [existingOngoingCohort] = await this.cohortRepo.list({
      pathId: args.pathId,
      status: "ongoing",
      studentId: args.studentId,
    })

    let existingMaterial: Material | null = null,
      existingMaterialSubmission: MaterialSubmission | null = null

    if (existingOngoingCohort) {
      existingMaterial = await this.materialRepo.get({
        cohortId: existingOngoingCohort.cohortId,
        materialId: args.checkpointId,
      })

      if (existingMaterial) {
        existingMaterialSubmission = await this.materialSubmissionRepo.get({
          cohortId: existingOngoingCohort.cohortId,
          materialId: args.checkpointId,
          studentId: args.studentId,
        })

        if (existingMaterialSubmission) {
          const existingMaterialSubmissionFeedback =
            await this.materialSubmissionFeedbackRepo.get({
              cohortId: existingOngoingCohort.cohortId,
              materialId: args.checkpointId,
              studentId: args.studentId,
            })

          if (existingMaterialSubmissionFeedback)
            return Left.create({
              code: "checkpoint_rated" as const,
              message: await this.translator.t(
                "common.errors.checkpoint_rated",
              ),
              status: HttpStatus.BAD_REQUEST,
            })
        }
      }
    }

    const submittedAt = new Date()
    const passedTime = moment(submittedAt).diff(
      moment(existingCompletedCheckpoint.startedAt),
      "seconds",
    )

    const submission = args.submission.map((url) => {
      return { type: isFileLink(url), url }
    })

    await this.completedCheckpointRepo.save({
      ...existingCompletedCheckpoint,
      isCompleted: true,
      passedTime,
      submission,
      submittedAt,
    })

    await this.completedNodeRepo.save({
      ...existingCompletedNode,
      endedAt: submittedAt,
      isCompleted: true,
      passedTime,
    })

    if (existingMaterial) {
      const inTime = moment(submittedAt).isAfter(
        moment(existingMaterial.deadline),
      )

      await this.materialSubmissionRepo.save({
        ...(existingMaterialSubmission || {}),
        cohort: existingOngoingCohort.cohortId,
        material: args.checkpointId,
        status: inTime ? "on_time_submitted" : "late_submitted",
        student: args.studentId,
        submission,
        submittedAt: submittedAt,
      })
    }

    await this.eventHub.send({
      activity: "upload-checkpoint",
      createdAt: new Date(),
      payload: {
        checkpointId: args.checkpointId,
        pathId: args.pathId,
        studentId: args.studentId,
        submittedAt,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.checkpoint_uploaded"),
      payload: {
        checkpointId: args.checkpointId,
        pathId: args.pathId,
        studentId: args.studentId,
      },
    })
  }
}
