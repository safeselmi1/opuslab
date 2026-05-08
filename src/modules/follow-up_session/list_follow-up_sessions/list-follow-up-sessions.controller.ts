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
import { IListFollowUpSessionsUseCase } from "./i-list-follow-up-sessions-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ListFollowUpSessionsController {
  constructor(
    @Inject(UseCases.listFollowUpSessions)
    private readonly listFollowUpSessionsUseCase: IListFollowUpSessionsUseCase,
  ) {}

  @Get(`:cohortId/${Routes.followUpSessions}`)
  async listFollowUpSessions(
    @Param("cohortId", ValidateMongoId) cohortId: string,
  ) {
    const result = await this.listFollowUpSessionsUseCase.execute(cohortId)

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }

    return { followUpSessions: result.value }
  }
}
