import {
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
import { IGetFollowUpSessionUseCase } from "./i-get-follow-up-session-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class GetFollowUpSessionController {
  constructor(
    @Inject(UseCases.getFollowUpSession)
    private readonly getFollowUpSessionUseCase: IGetFollowUpSessionUseCase,
  ) {}

  @Get(`:cohortId/${Routes.followUpSessions}/:followUpSessionId`)
  async getFollowUpSession(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("followUpSessionId", ValidateMongoId)
    followUpSessionId: string,
  ) {
    const followUpSession = await this.getFollowUpSessionUseCase.execute({
      cohortId,
      followUpSessionId,
    })

    if (followUpSession.isLeft()) {
      const { code, message, status } = followUpSession.error
      throw new HttpException({ code, message }, status)
    }

    return { followUpSession: followUpSession.value }
  }
}
