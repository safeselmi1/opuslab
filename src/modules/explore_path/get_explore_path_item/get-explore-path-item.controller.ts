import {
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetExplorePathItemUseCase } from "./i-get-explore-path-item-use-case"

// TODO: /paths/:pathId is useless remove it
//  or replace /path_items/:pathItemId with /entities/:entity
@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetExplorePathItemController {
  constructor(
    @Inject(UseCases.getExplorePathItem)
    private readonly getExplorePathItemUseCase: IGetExplorePathItemUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.pathItems}/:pathItemId`)
  async getExplorePath(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("pathItemId", ValidateMongoId) pathItemId: string,
  ) {
    const explorePathItem = await this.getExplorePathItemUseCase.execute({
      pathId,
      pathItemId,
    })

    if (explorePathItem.isLeft()) {
      const { code, message, status } = explorePathItem.error
      throw new HttpException({ code, message }, status)
    }

    return { pathItem: explorePathItem.value }
  }
}
