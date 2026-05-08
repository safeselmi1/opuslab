import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListExplorePathsUseCase } from "./i-list-explore-paths-use-case"
import { ListExplorePathsQuery } from "./list-explore-paths-query"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListExplorePathsController {
  constructor(
    @Inject(UseCases.listExplorePaths)
    private readonly listExplorePathsUseCase: IListExplorePathsUseCase,
  ) {}

  @Get(Routes.paths)
  async listExplorePaths(@Query() query: ListExplorePathsQuery) {
    const explorePaths = await this.listExplorePathsUseCase.execute(query)
    if (explorePaths.isRight()) return { paths: explorePaths.value }
  }
}
