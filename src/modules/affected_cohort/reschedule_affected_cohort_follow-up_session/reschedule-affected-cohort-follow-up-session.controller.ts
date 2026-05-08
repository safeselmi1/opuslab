import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Patch,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IRescheduleAffectedCohortFollowUpSessionUseCase } from "./i-reschedule-affected-cohort-follow-up-session-use-case"
import { RescheduleAffectedCohortFollowUpSessionArgs } from "./reschedule-affected-cohort-follow-up-session-args"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class RescheduleAffectedCohortFollowUpSessionController {
  constructor(
    @Inject(UseCases.rescheduleAffectedCohortFollowUpSession)
    private readonly rescheduleAffectedCohortFollowUpSessionUseCase: IRescheduleAffectedCohortFollowUpSessionUseCase,
  ) {}

  @Patch(
    `${Routes.cohorts}/:cohortId/${Routes.followUpSessions}/:followUpSessionId`,
  )
  async rescheduleAffectedCohortFollowUpSession(
    @Body() args: RescheduleAffectedCohortFollowUpSessionArgs,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const rescheduledFollowUpSession =
      await this.rescheduleAffectedCohortFollowUpSessionUseCase.execute({
        cohortId,
        followUpSessionId,
        instructorId,
        ...args,
      })

    if (rescheduledFollowUpSession.isLeft()) {
      const { code, message, status } = rescheduledFollowUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return rescheduledFollowUpSession.value
  }
}
