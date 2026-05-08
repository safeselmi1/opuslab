import { Body, Controller, HttpException, Inject, Post } from "@nestjs/common"
import { Routes, UseCases } from "src/utils/constants"

import { IResetPasswordUseCase } from "./i-reset-password-use-case"
import { ResetPasswordArgs } from "./reset-password-args"

@Controller(Routes.passwords)
export class ResetPasswordController {
  constructor(
    @Inject(UseCases.resetPassword)
    private readonly resetPasswordUseCase: IResetPasswordUseCase,
  ) {}

  @Post(Routes.reset)
  async resetPassword(@Body() args: ResetPasswordArgs) {
    const updatedPassword = await this.resetPasswordUseCase.execute(args)

    if (updatedPassword.isLeft()) {
      const { code, message, status } = updatedPassword.error
      throw new HttpException({ code, message }, status)
    }

    return updatedPassword.value
  }
}
