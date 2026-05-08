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
import { IToggleFollowUpSessionStatusUseCase } from "./i-toggle-follow-up-session-status-use-case"
import { ToggleFollowUpSessionStatusArgs } from "./toggle-follow-up-session-status-args"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ToggleFollowUpSessionStatusController {
  constructor(
    @Inject(UseCases.toggleFollowUpSessionStatus)
    private readonly toggleFollowUpSessionStatusUseCase: IToggleFollowUpSessionStatusUseCase,
  ) {}

  @Patch(
    `:cohortId/${Routes.followUpSessions}/:followUpSessionId/${Routes.status}`,
  )
  async toggleFollowUpSessionStatus(
    @Body() args: ToggleFollowUpSessionStatusArgs,
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const toggledFollowUpSessionStatus =
      await this.toggleFollowUpSessionStatusUseCase.execute({
        ...args,
        cohortId,
        followUpSessionId,
      })

    if (toggledFollowUpSessionStatus.isLeft()) {
      const { code, message, status } = toggledFollowUpSessionStatus.error
      throw new HttpException({ code, message }, status)
    }

    return toggledFollowUpSessionStatus.value
  }
}
