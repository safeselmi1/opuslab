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
import { IRescheduleFollowUpSessionUseCase } from "./i-reschedule-follow-up-session-use-case"
import { RescheduleFollowUpSessionArgs } from "./reschedule-follow-up-session-args"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class RescheduleFollowUpSessionController {
  constructor(
    @Inject(UseCases.rescheduleFollowUpSession)
    private readonly rescheduleFollowUpSessionUseCase: IRescheduleFollowUpSessionUseCase,
  ) {}

  @Patch(`:cohortId/${Routes.followUpSessions}/:followUpSessionId`)
  async rescheduleFollowUpSession(
    @Body() args: RescheduleFollowUpSessionArgs,
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const rescheduledFollowUpSession =
      await this.rescheduleFollowUpSessionUseCase.execute({
        cohortId,
        followUpSessionId,
        ...args,
      })

    if (rescheduledFollowUpSession.isLeft()) {
      const { code, message, status } = rescheduledFollowUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return rescheduledFollowUpSession.value
  }
}
