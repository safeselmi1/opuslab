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
import { IScheduleAffectedFollowUpSessionUseCase } from "./i-schedule-affected-cohort-follow-up-session-use-case"
import { ScheduleAffectedCohortFollowUpSessionArgs } from "./schedule-affected-cohort-follow-up-session-args"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ScheduleAffectedCohortFollowUpSessionController {
  constructor(
    @Inject(UseCases.scheduleAffectedCohortFollowUpSession)
    private readonly scheduleAffectedCohortFollowUpSessionUseCase: IScheduleAffectedFollowUpSessionUseCase,
  ) {}

  @Post(`${Routes.cohorts}/:cohortId/${Routes.followUpSessions}`)
  async scheduleAffectedCohortFollowUpSession(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Body() args: ScheduleAffectedCohortFollowUpSessionArgs,
    @Res() res: Response,
  ) {
    const scheduledAffectedCohortFollowUpSession =
      await this.scheduleAffectedCohortFollowUpSessionUseCase.execute({
        ...args,
        cohortId,
        instructorId,
      })

    if (scheduledAffectedCohortFollowUpSession.isLeft()) {
      const { code, message, status } =
        scheduledAffectedCohortFollowUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return res
      .status(HttpStatus.CREATED)
      .json(scheduledAffectedCohortFollowUpSession.value)
  }
}
