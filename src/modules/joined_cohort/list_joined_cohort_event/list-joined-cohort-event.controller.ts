import { Body, Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListJoinedCohortEventsUseCase } from "./i-list-joined-cohort-event-use-case"

@Controller(Routes.joined)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListJoinedCohortEventController {
  constructor(
    @Inject(UseCases.listJoinedCohortEvents)
    private readonly listJoinedCohortEventsUseCase: IListJoinedCohortEventsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.events}`)
  async listJoinedCohortEvents(
    @Param("cohortId", ValidateMongoId) cohort: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const events = await this.listJoinedCohortEventsUseCase.execute({
      cohort,
      studentId,
    })
    return { events }
  }
}
