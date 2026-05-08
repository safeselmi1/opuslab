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
  GetExplorePathItemArgs,
  GetExplorePathItemResult,
  IGetExplorePathItemUseCase,
} from "./i-get-explore-path-item-use-case"

@Injectable()
export class GetExplorePathItemUseCase implements IGetExplorePathItemUseCase {
  constructor(
    @Inject(Mappers.pathItem)
    private readonly pathItemMapper: IMapper<PathItem, PathItemDTO>,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetExplorePathItemArgs,
  ): Promise<GetExplorePathItemResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.getById(args.pathItemId)

    if (!existingPathItem)
      return Left.create({
        code: "path_item_not_found" as const,
        message: await this.translator.t("common.errors.path_item_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedPathItem = this.pathItemMapper.toDTO(existingPathItem)
    return Right.create(mappedPathItem)
  }
}
