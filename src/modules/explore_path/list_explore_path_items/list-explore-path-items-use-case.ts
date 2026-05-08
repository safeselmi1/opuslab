import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { PathItem } from "../../path_item/config/path-item.domain"
import { PathItemDTO } from "../../path_item/config/path-item.dto"
import {
  IListExplorePathItemsUseCase,
  ListExplorePathItemsArgs,
  ListExplorePathItemsResult,
} from "./i-list-explore-path-items-use-case"

@Injectable()
export class ListExplorePathItemsUseCase
  implements IListExplorePathItemsUseCase
{
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Mappers.pathItem)
    private readonly pathItemMapper: IMapper<PathItem, PathItemDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListExplorePathItemsArgs,
  ): Promise<ListExplorePathItemsResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const pathItems = await this.pathItemRepo.list({
      entityType: args.entityType,
      pathId: args.pathId,
    })

    const mappedPaths = pathItems.map(this.pathItemMapper.toDTO)
    return Right.create(mappedPaths)
  }
}
