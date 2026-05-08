import { Body, Controller, HttpException, Inject, Post } from "@nestjs/common"

import { Routes, UseCases } from "../../../utils/constants"
import { IRequestResetPasswordUseCase } from "./i-request-reset-password-use-case"
import { RequestResetPasswordArgs } from "./request-reset-password-args"

@Controller(Routes.passwords)
export class RequestResetPasswordController {
  constructor(
    @Inject(UseCases.requestResetPassword)
    private readonly requestResetPasswordUseCase: IRequestResetPasswordUseCase,
  ) {}

  @Post(Routes.requests)
  async requestResetPassword(@Body() args: RequestResetPasswordArgs) {
    const resetPasswordRequest = await this.requestResetPasswordUseCase.execute(
      args.userEmail,
    )

    if (resetPasswordRequest.isLeft()) {
      const { code, message, status } = resetPasswordRequest.error
      throw new HttpException({ code, message }, status)
    }

    return { request: resetPasswordRequest.value }
  }
}
