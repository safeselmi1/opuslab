import {
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListExplorePathItemsUseCase } from "./i-list-explore-path-items-use-case"
import { ListExplorePathItemsQuery } from "./list-explore-path-items-query"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListExplorePathItemsController {
  constructor(
    @Inject(UseCases.listExplorePathItems)
    private readonly listExplorePathItemsUseCase: IListExplorePathItemsUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.pathItems}`)
  async listExplorePaths(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Query() query: ListExplorePathItemsQuery,
  ) {
    const explorePathItems = await this.listExplorePathItemsUseCase.execute({
      pathId,
      ...query,
    })

    if (explorePathItems.isLeft()) {
      const { code, message, status } = explorePathItems.error
      throw new HttpException({ code, message }, status)
    }

    return { pathItems: explorePathItems.value }
  }
}
