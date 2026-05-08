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
import { ISkillRepo } from "../../skill/config/i-skill.repo"
import { ICompletedSkillRepo } from "../config/i-completed-skill.repo"
import {
  CompleteSkillArgs,
  CompleteSkillResult,
  ICompleteSkillUseCase,
} from "./i-complete-skill-use-case"

@Injectable()
export class CompleteSkillUseCase implements ICompleteSkillUseCase {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedSkill)
    private readonly completedSkillRepo: ICompletedSkillRepo,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.skill) private readonly skillRepo: ISkillRepo,
    @Inject(Events.completedNode)
    private readonly completedNodeEvent: INodeCompletedEvent,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: CompleteSkillArgs): Promise<CompleteSkillResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSkill = await this.skillRepo.getById({
      skillId: args.skillId,
    })

    if (!existingSkill)
      return Left.create({
        code: "skill_not_found" as const,
        message: await this.translator.t("common.errors.skill_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.skillId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t("common.errors.skill_not_in_path"),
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
      entityId: args.skillId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingCompletedTargetNode)
      return Left.create({
        code: "skill_not_started" as const,
        message: await this.translator.t("common.errors.skill_not_started"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedSkill = await this.completedSkillRepo.get({
      pathId: args.pathId,
      skillId: args.skillId,
      studentId: args.studentId,
    })

    if (!existingCompletedSkill)
      return Left.create({
        code: "skill_not_started" as const,
        message: await this.translator.t("common.errors.skill_not_started"),
        status: HttpStatus.BAD_REQUEST,
      })

    if (existingCompletedTargetNode.isCompleted)
      return Left.create({
        code: "path_item_completed" as const,
        message: await this.translator.t(
          "common.errors.skill_already_completed",
        ),
        status: HttpStatus.CONFLICT,
      })

    const endedAt = new Date()
    const passedTime = moment(endedAt).diff(
      moment(existingCompletedSkill.startedAt),
      "seconds",
    )

    await this.completedNodeRepo.save({
      ...existingCompletedTargetNode,
      endedAt,
      isCompleted: true,
      passedTime,
      score: existingSkill.score,
    })

    await this.completedSkillRepo.save({
      ...existingCompletedSkill,
      endedAt,
      isCompleted: true,
      passedTime,
      score: existingSkill.score,
    })

    await this.completedNodeEvent.newCompletedNode({
      entityId: args.skillId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    await this.eventHub.send({
      activity: "complete-skill",
      createdAt: endedAt,
      payload: {
        pathId: args.pathId,
        skillId: args.skillId,
        studentId: args.studentId,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.skill_completed"),
      payload: {
        pathId: args.pathId,
        skillId: args.skillId,
        studentId: args.studentId,
      },
    })
  }
}
