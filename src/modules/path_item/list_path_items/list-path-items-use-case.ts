import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { TEntity } from "../../graph/config/graph.domain"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../config/i-path-item.repo"
import { PathItem } from "../config/path-item.domain"
import { PathItemDTO } from "../config/path-item.dto"
import {
  IListPathItemsUseCase,
  ListPathItemResult,
  ListPathItemsArgs,
} from "./i-list-path-items-use-case"

@Injectable()
export class ListPathItemsUseCase implements IListPathItemsUseCase {
  constructor(
    @Inject(Mappers.pathItem)
    private readonly pathItemMapper: IMapper<PathItem, PathItemDTO>,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: ListPathItemsArgs): Promise<ListPathItemResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const pathItems = await this.pathItemRepo.list({
      entityType: args.entityType as TEntity,
      pathId: args.pathId,
    })

    const mappedPathItems = pathItems.map(this.pathItemMapper.toDTO)
    return Right.create(mappedPathItems)
  }
}
