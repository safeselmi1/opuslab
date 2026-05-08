import { Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import {
  defaultSkillDifficulty,
  defaultSkillScore,
  Events,
  Repos,
} from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { TEntity } from "../../graph/config/graph.domain"
import { IEntityCreatedEvent } from "../../graph/entity_created/entity-created.event"
import { ISkillRepo } from "../config/i-skill.repo"
import { Skill } from "../config/skill.domain"
import { CreateSkillArgs } from "./create-skill.args"
import {
  CreateSkillResult,
  ICreateSkillUseCase,
} from "./i-create-skill-use-case"

@Injectable()
export class CreateSkillUseCase implements ICreateSkillUseCase {
  constructor(
    @Inject(Events.entityCreated)
    private readonly entityCreatedEvent: IEntityCreatedEvent,
    @Inject(Repos.skill) private readonly skillRepo: ISkillRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreateSkillArgs): Promise<CreateSkillResult> {
    const createdAt = new Date()
    const skillId = generateId()

    const newSkill = {
      contentFileURL: [
        { content: args.contentFileURL, language: args.defaultLanguage },
      ],
      createdAt,
      defaultLanguage: args.defaultLanguage,
      deletedAt: undefined,
      difficulty: args.difficulty || defaultSkillDifficulty,
      label: [{ content: args.label, language: args.defaultLanguage }],
      metaTags: args.metaTags.map((tag) => [
        { content: tag, language: args.defaultLanguage },
      ]),
      score: args.score || defaultSkillScore,
      skillId,
      slug: args.slug,
      updatedAt: createdAt,
    } satisfies Skill

    await this.skillRepo.save(newSkill)

    await this.entityCreatedEvent.newCreatedEntity({
      entityId: newSkill.skillId,
      entityType: TEntity.skills,
      position: args.position,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.skill_created_successfully",
      ),
      payload: { skillId },
    })
  }
}
