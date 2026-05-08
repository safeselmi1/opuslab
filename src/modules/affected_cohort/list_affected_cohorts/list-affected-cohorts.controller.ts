import { Body, Controller, Get, Inject, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListAffectedCohortsUseCase } from "./i-list-affected-cohorts-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortsController {
  constructor(
    @Inject(UseCases.listAffectedCohorts)
    private readonly listAffectedCohortsUseCase: IListAffectedCohortsUseCase,
  ) {}

  @Get(Routes.cohorts)
  async listAffectedCohorts(
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohorts =
      await this.listAffectedCohortsUseCase.execute(instructorId)

    if (affectedCohorts.isRight())
      return { affectedCohorts: affectedCohorts.value }
  }
}
