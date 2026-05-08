import { Body, Controller, HttpException, Inject, Post } from "@nestjs/common"

import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Routes, UseCases } from "../../../utils/constants"
import { ConfirmEmailArgs } from "./confirm-email-args"
import { IConfirmUseCase } from "./i-confirm-use-case"

@Controller(Routes.accounts)
export class ConfirmController {
  constructor(
    @Inject(UseCases.confirm) private readonly confirmUseCase: IConfirmUseCase,
  ) {}

  @Post(Routes.confirm)
  async confirmEmail(
    @Body() args: ConfirmEmailArgs,
    @Body("userId", ValidateMongoId) loggedUserId: string,
  ) {
    const confirmed = await this.confirmUseCase.execute({
      ...args,
      loggedUserId,
    })
    if (confirmed.isLeft()) {
      const { code, message, status } = confirmed.error
      throw new HttpException({ code, message }, status)
    }

    return confirmed.value
  }
}
