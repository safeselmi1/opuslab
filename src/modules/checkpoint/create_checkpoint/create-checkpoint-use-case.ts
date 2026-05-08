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
import { Checkpoint } from "../config/checkpoint.domain"
import { ICheckpointRepo } from "../config/i-checkpoint.repo"
import {
  CreateCheckpointArgs,
  CreateCheckpointResult,
  ICreateCheckpointUseCase,
} from "./i-create-checkpoint-use-case"

@Injectable()
export class CreateCheckpointUseCase implements ICreateCheckpointUseCase {
  constructor(
    @Inject(Events.entityCreated)
    private readonly entityCreatedEvent: IEntityCreatedEvent,
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreateCheckpointArgs): Promise<CreateCheckpointResult> {
    const createdAt = new Date()
    const checkpointId = generateId()

    const newCheckpoint = {
      checkpointId,
      contentFileURL: [
        { content: args.contentFileURL, language: args.defaultLanguage },
      ],
      createdAt,
      defaultLanguage: args.defaultLanguage,
      deletedAt: undefined,
      difficulty: args.difficulty || defaultSuperSkillDifficulty,
      label: [{ content: args.label, language: args.defaultLanguage }],
      metaTags: args.metaTags.map((metaTag) => [
        { content: metaTag, language: args.defaultLanguage },
      ]),
      score: args.score || defaultSuperSkillScore,
      slug: args.slug,
      updatedAt: createdAt,
    } satisfies Checkpoint

    await this.checkpointRepo.save(newCheckpoint)

    await this.entityCreatedEvent.newCreatedEntity({
      entityId: checkpointId,
      entityType: TEntity.checkpoints,
      position: args.position,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.checkpoint_created_successfully",
      ),
      payload: { checkpointId },
    })
  }
}
