import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListCohortsUseCase } from "./i-list-cohorts-use-case"
import { ListCohortsQuery } from "./list-cohorts-query"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ListCohortsController {
  constructor(
    @Inject(UseCases.listCohorts)
    private readonly listCohortsUseCase: IListCohortsUseCase,
  ) {}

  @Get()
  async listCohorts(@Query() query: ListCohortsQuery) {
    const cohorts = await this.listCohortsUseCase.execute(query)
    if (cohorts.isRight()) return { cohorts: cohorts.value }
  }
}
