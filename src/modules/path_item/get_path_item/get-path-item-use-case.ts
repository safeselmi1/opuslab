import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathItemRepo } from "../config/i-path-item.repo"
import { PathItem } from "../config/path-item.domain"
import { PathItemDTO } from "../config/path-item.dto"
import {
  GetPathItemResult,
  IGetPathItemUseCase,
} from "./i-get-path-item-use-case"

@Injectable()
export class GetPathItemUseCase implements IGetPathItemUseCase {
  constructor(
    @Inject(Mappers.pathItem)
    private readonly pathItemMapper: IMapper<PathItem, PathItemDTO>,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    private readonly translator: Translator,
  ) {}

  async execute(pathItemId: string): Promise<GetPathItemResult> {
    const pathItem = await this.pathItemRepo.getById(pathItemId)

    if (!pathItem)
      return Left.create({
        code: "path_item_not_found" as const,
        message: await this.translator.t(
          "common.errors.path_item_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedPathItem = this.pathItemMapper.toDTO(pathItem)
    return Right.create(mappedPathItem)
  }
}
