import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { IGraphRepo } from "../../graph/config/i-graph.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../config/i-path-item.repo"
import {
  CreatePathItemArgs,
  CreatePathItemResult,
  ICreatePathItemUseCase,
} from "./i-create-path-item-use-case"

@Injectable()
export class CreatePathItemUseCase implements ICreatePathItemUseCase {
  constructor(
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.graph) private readonly graphRepo: IGraphRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreatePathItemArgs): Promise<CreatePathItemResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEntity = await this.graphRepo.getByEntity(args.entityId)
    if (!existingEntity)
      return Left.create({
        code: "entity_not_found" as const,
        message: await this.translator.t("common.errors.entity_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.entityId,
      pathId: args.pathId,
    })

    if (existingPathItem)
      return Left.create({
        code: "path_item_exists" as const,
        message: await this.translator.t("common.errors.path_item_exists"),
        status: HttpStatus.CONFLICT,
      })

    const createdAt = new Date()
    const pathItemId = generateId()

    await this.pathItemRepo.save({
      createdAt,
      deletedAt: undefined,
      entity: args.entityId,
      entityType: existingEntity.entityType,
      path: args.pathId,
      pathItemId,
      updatedAt: createdAt,
    })

    await this.pathRepo.save({
      ...existingPath,
      checkpointsCount:
        existingEntity.entityType === "checkpoints"
          ? existingPath.checkpointsCount + 1
          : existingPath.checkpointsCount,
      itemsCount: existingPath.itemsCount + 1,
      quizzesCount:
        existingEntity.entityType === "quizzes"
          ? existingPath.quizzesCount + 1
          : existingPath.quizzesCount,
      skillsCount:
        existingEntity.entityType === "skills"
          ? existingPath.skillsCount + 1
          : existingPath.skillsCount,
      superSkillsCount:
        existingEntity.entityType === "superSkills"
          ? existingPath.superSkillsCount + 1
          : existingPath.superSkillsCount,
      updatedAt: createdAt,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.path_item_created"),
      payload: { pathItemId },
    })
  }
}
