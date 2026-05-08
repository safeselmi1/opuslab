import { Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import {
  defaultSuperSkillDifficulty,
  defaultSuperSkillScore,
  Events,
  Repos,
} from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { TEntity } from "../../graph/config/graph.domain"
import { IEntityCreatedEvent } from "../../graph/entity_created/entity-created.event"
import { ISuperSkillRepo } from "../config/i-super-skill.repo"
import { SuperSkill } from "../config/super-skill.domain"
import {
  CreateSuperSkillArgs,
  CreateSuperSkillResult,
  ICreateSuperSkillUseCase,
} from "./i-create-super-skill-use-case"

@Injectable()
export class CreateSuperSkillUseCase implements ICreateSuperSkillUseCase {
  constructor(
    @Inject(Events.entityCreated)
    private readonly entityCreatedEvent: IEntityCreatedEvent,
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreateSuperSkillArgs): Promise<CreateSuperSkillResult> {
    const createdAt = new Date()
    const superSkillId = generateId()

    const newSuperSkill = {
      contentFileURL: [
        { content: args.contentFileURL, language: args.defaultLanguage },
      ],
      createdAt,
      defaultLanguage: args.defaultLanguage,
      deletedAt: undefined,
      description: [
        { content: args.description, language: args.defaultLanguage },
      ],
      difficulty: defaultSuperSkillDifficulty || defaultSuperSkillDifficulty,
      label: [{ content: args.label, language: args.defaultLanguage }],
      metaTags: args.metaTags.map((metaTag) => [
        { content: metaTag, language: args.defaultLanguage },
      ]),
      score: args.score || defaultSuperSkillScore,
      slug: args.slug,
      superSkillId,
      updatedAt: createdAt,
    } satisfies SuperSkill

    await this.superSkillRepo.save(newSuperSkill)

    await this.entityCreatedEvent.newCreatedEntity({
      entityId: newSuperSkill.superSkillId,
      entityType: TEntity.superSkills,
      position: args.position,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.super_skill_created_successfully",
      ),
      payload: { superSkillId },
    })
  }
}
