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
import { IGetAffectedCohortFollowUpSessionUseCase } from "./i-get-affected-cohort-follow-up-session-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortFollowUpSessionController {
  constructor(
    @Inject(UseCases.getAffectedCohortFollowUpSession)
    private readonly getAffectedCohortFollowUpSessionUseCase: IGetAffectedCohortFollowUpSessionUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.followUpSessions}/:followUpSessionId`,
  )
  async getAffectedCohortFollowUpSession(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const followUpSession =
      await this.getAffectedCohortFollowUpSessionUseCase.execute({
        cohortId,
        followUpSessionId,
        instructorId,
      })

    if (followUpSession.isLeft()) {
      const { code, message, status } = followUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return { followUpSession: followUpSession.value }
  }
}
