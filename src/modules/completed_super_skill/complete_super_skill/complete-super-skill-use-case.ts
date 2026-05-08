import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Events, Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICompletedNodeRepo } from "../../completed_node/config/i-completed-node.repo"
import { INodeCompletedEvent } from "../../completed_node/node_completed/node-completed.event"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { ISuperSkillRepo } from "../../super_skill/config/i-super-skill.repo"
import { ICompletedSuperSkillRepo } from "../config/i-completed-super-skill.repo"
import {
  CompleteSuperSkillArgs,
  CompleteSuperSkillResult,
  ICompleteSuperSkillUseCase,
} from "./i-complete-super-skill-use-case"

@Injectable()
export class CompleteSuperSkillUseCase implements ICompleteSuperSkillUseCase {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedSuperSkill)
    private readonly completedSuperSkillRepo: ICompletedSuperSkillRepo,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    @Inject(Events.completedNode)
    private readonly completedNodeEvent: INodeCompletedEvent,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: CompleteSuperSkillArgs,
  ): Promise<CompleteSuperSkillResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSuperSkill = await this.superSkillRepo.getById({
      superSkillId: args.superSkillId,
    })

    if (!existingSuperSkill)
      return Left.create({
        code: "super_skill_not_found" as const,
        message: await this.translator.t("common.errors.super_skill_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.superSkillId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t(
          "common.errors.super_skill_not_in_path",
        ),
        status: HttpStatus.BAD_REQUEST,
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

    const existingCompletedTargetNode = await this.completedNodeRepo.get({
      entityId: args.superSkillId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    const existingCompletedSuperSkill = await this.completedSuperSkillRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
      superSkillId: args.superSkillId,
    })

    if (!existingCompletedTargetNode || !existingCompletedSuperSkill)
      return Left.create({
        code: "super_skill_not_started" as const,
        message: await this.translator.t(
          "common.errors.super_skill_not_started",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    if (existingCompletedTargetNode.isCompleted)
      return Left.create({
        code: "path_item_completed" as const,
        message: await this.translator.t(
          "common.errors.super_skill_already_completed",
        ),
        status: HttpStatus.CONFLICT,
      })

    const endedAt = new Date()
    const passedTime = moment(endedAt).diff(
      moment(existingCompletedSuperSkill.startedAt),
      "seconds",
    )

    await this.completedNodeRepo.save({
      ...existingCompletedTargetNode,
      endedAt,
      isCompleted: true,
      passedTime,
      score: existingSuperSkill.score,
    })

    await this.completedSuperSkillRepo.save({
      ...existingCompletedSuperSkill,
      endedAt,
      isCompleted: true,
      passedTime,
      score: existingSuperSkill.score,
    })

    await this.completedNodeEvent.newCompletedNode({
      entityId: args.superSkillId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    await this.eventHub.send({
      activity: "complete-super-skill",
      createdAt: new Date(),
      payload: {
        pathId: args.pathId,
        studentId: args.studentId,
        superSkillId: args.superSkillId,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.super_skill_completed"),
      payload: {
        pathId: args.pathId,
        studentId: args.studentId,
        superSkillId: args.superSkillId,
      },
    })
  }
}
