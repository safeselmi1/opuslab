import {
  Body,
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
import { IListAffectedCohortFollowUpSessionsUseCase } from "./i-list-affected-cohort-follow-up-sessions-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortFollowUpSessionsController {
  constructor(
    @Inject(UseCases.listAffectedCohortFollowUpSessions)
    private readonly listAffectedCohortFollowUpSessionsUseCase: IListAffectedCohortFollowUpSessionsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.followUpSessions}`)
  async listAffectedCohortFollowUpSessions(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const followUpSessions =
      await this.listAffectedCohortFollowUpSessionsUseCase.execute({
        cohortId,
        instructorId,
      })

    if (followUpSessions.isLeft()) {
      const { code, message, status } = followUpSessions.error
      throw new HttpException({ code, message }, status)
    }

    return { followUpSessions: followUpSessions.value }
  }
}
