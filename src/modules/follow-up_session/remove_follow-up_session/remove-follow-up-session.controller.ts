import {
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
import { IRemoveFollowUpSessionUseCase } from "./i-remove-follow-up-session-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class RemoveFollowUpSessionController {
  constructor(
    @Inject(UseCases.removeFollowUpSession)
    private readonly removeFollowUpSessionUseCase: IRemoveFollowUpSessionUseCase,
  ) {}

  @Delete(`/:cohortId/${Routes.followUpSessions}/:followUpSessionId`)
  async removeFollowUpSession(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const removeFollowUpSession =
      await this.removeFollowUpSessionUseCase.execute({
        cohortId,
        followUpSessionId,
      })

    if (removeFollowUpSession.isLeft()) {
      const { code, message, status } = removeFollowUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return removeFollowUpSession.value
  }
}
