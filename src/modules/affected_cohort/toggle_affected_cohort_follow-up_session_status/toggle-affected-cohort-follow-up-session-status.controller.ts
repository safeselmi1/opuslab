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
import { IToggleFollowUpSessionUseCase } from "./i-toggle-affected-cohort-follow-up-session-status-use-case"
import { ToggleAffectedCohortFollowUpSessionStatusArgs } from "./toggle-affected-cohort-follow-up-session-status-args"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ToggleAffectedCohortFollowUpSessionStatusController {
  constructor(
    @Inject(UseCases.toggleAffectedCohortFollowUpSessionStatus)
    private readonly toggleAffectedCohortFollowUpSessionStatusUseCase: IToggleFollowUpSessionUseCase,
  ) {}

  @Patch(
    `${Routes.cohorts}/:cohortId/${Routes.followUpSessions}/:followUpSessionId/${Routes.status}`,
  )
  async toggleAffectedCohortFollowUpSessionStatus(
    @Body() args: ToggleAffectedCohortFollowUpSessionStatusArgs,
    @Param("userId", ValidateMongoId) instructorId: string,
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const updatedFollowUpSessionStatus =
      await this.toggleAffectedCohortFollowUpSessionStatusUseCase.execute({
        ...args,
        cohortId,
        followUpSessionId,
        instructorId,
      })

    if (updatedFollowUpSessionStatus.isLeft()) {
      const { code, message, status } = updatedFollowUpSessionStatus.error
      throw new HttpException({ code, message }, status)
    }

    return updatedFollowUpSessionStatus.value
  }
}
