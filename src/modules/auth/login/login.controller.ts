import {
  Body,
  Controller,
  Headers,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  Res,
} from "@nestjs/common"
import { Response } from "express"

import { refreshKey, Routes, UseCases } from "../../../utils/constants"
import { refreshTokenCookieOptions } from "../../../utils/cookie-options"
import { ILoginUseCase } from "./i-login-use.case"
import { LoginArgs } from "./login-args"

@Controller(Routes.auth)
export class LoginController {
  constructor(@Inject(UseCases.login) private readonly login: ILoginUseCase) {}

  @Post(Routes.login)
  async loginUser(
    @Body() args: LoginArgs,
    @Headers("user-agent") userAgent: string,
    @Res() res: Response,
  ) {
    const loggedUser = await this.login.execute({ ...args, userAgent })

    if (loggedUser.isLeft()) {
      const { code, message, status } = loggedUser.error
      throw new HttpException({ code, message }, status)
    }

    return res
      .cookie(refreshKey, loggedUser.value.refresh.token, {
        ...refreshTokenCookieOptions,
        expires: loggedUser.value.refresh.expiresIn,
      })

      .status(HttpStatus.OK)
      .send(loggedUser.value)
  }
}
