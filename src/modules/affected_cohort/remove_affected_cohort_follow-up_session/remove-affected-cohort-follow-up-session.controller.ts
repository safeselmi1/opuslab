import {
  Body,
  Controller,
  Delete,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IRemoveAffectedCohortFollowUpSessionUseCase } from "./i-remove-affected-cohort-follow-up-session-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class RemoveAffectedCohortFollowUpSessionController {
  constructor(
    @Inject(UseCases.removeAffectedCohortFollowUpSession)
    private readonly removeAffectedCohortFollowUpSessionUseCase: IRemoveAffectedCohortFollowUpSessionUseCase,
  ) {}

  @Delete(
    `${Routes.cohorts}/:cohortId/${Routes.followUpSessions}/:followUpSessionId`,
  )
  async removeAffectedCohortFollowUpSession(
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
    @Param("cohort", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const removedFollowUpSession =
      await this.removeAffectedCohortFollowUpSessionUseCase.execute({
        cohortId,
        followUpSessionId,
        instructorId,
      })

    if (removedFollowUpSession.isLeft()) {
      const { code, message, status } = removedFollowUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return removedFollowUpSession.value
  }
}
