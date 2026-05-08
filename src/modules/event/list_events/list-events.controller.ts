import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Req,
  UseGuards,
} from "@nestjs/common"
import { Request } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListCohortEventsUseCase } from "./i-list-events-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ListCohortEventsController {
  constructor(
    @Inject(UseCases.listCohortEvents)
    private readonly listCohortEventsUseCase: IListCohortEventsUseCase,
  ) {}

  @Get(`/:cohortId/${Routes.events}`)
  async listCohortEvents(
    @Param("cohortId", ValidateMongoId) cohort: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Req() req: Request,
  ) {
    const preferredLanguage = (req as any)?.user?.preferredLanguage || undefined

    return {
      events: await this.listCohortEventsUseCase.execute({
        cohort,
        instructorId,
        preferredLanguage,
      }),
    }
  }
}
