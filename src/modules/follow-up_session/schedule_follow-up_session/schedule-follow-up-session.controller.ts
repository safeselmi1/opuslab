import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IScheduleFollowUpSessionUseCase } from "./i-schedule-follow-up-session-use-case"
import { ScheduleFollowUpSessionArgs } from "./schedule-follow-up-session-args"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ScheduleFollowUpSessionController {
  constructor(
    @Inject(UseCases.scheduleFollowUpSession)
    private readonly scheduleFollowUpSessionUseCase: IScheduleFollowUpSessionUseCase,
  ) {}

  @Post(`:cohortId/${Routes.followUpSessions}`)
  async ScheduleFollowUpSession(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body() args: ScheduleFollowUpSessionArgs,
    @Res() res: Response,
  ) {
    const scheduledFollowUpSession =
      await this.scheduleFollowUpSessionUseCase.execute({ ...args, cohortId })

    if (scheduledFollowUpSession.isLeft()) {
      const { code, message, status } = scheduledFollowUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(scheduledFollowUpSession.value)
  }
}
