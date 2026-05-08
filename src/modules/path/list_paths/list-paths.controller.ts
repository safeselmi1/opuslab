import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListPathsUseCase } from "./i-list-paths-use-case"
import { ListPathsQuery } from "./list-paths-query"

@Controller(Routes.paths)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator, Role.admin, Role.sales))
export class ListPathsController {
  constructor(
    @Inject(UseCases.listPaths)
    private readonly getPathUseCase: IListPathsUseCase,
  ) {}

  @Get()
  async listPaths(@Query() query: ListPathsQuery) {
    const paths = await this.getPathUseCase.execute(query)
    if (paths.isRight()) return { paths: paths.value }
  }
}
