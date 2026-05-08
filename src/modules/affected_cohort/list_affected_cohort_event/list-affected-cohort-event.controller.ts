import { Body, Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListAffectedCohortEventsUseCase } from "./i-list-affected-cohort-event-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortEventsController {
  constructor(
    @Inject(UseCases.listAffectedCohortEvents)
    private readonly listAffectedCohortEventsUseCase: IListAffectedCohortEventsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.events}`)
  async listAffectedCohortEvents(
    @Param("cohortId", ValidateMongoId) cohort: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    return {
      events: await this.listAffectedCohortEventsUseCase.execute({
        cohort,
        instructorId,
      }),
    }
  }
}
