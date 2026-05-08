import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  Req,
  Res,
} from "@nestjs/common"
import { Request, Response } from "express"

import { refreshKey, Routes, UseCases } from "../../../utils/constants"
import { refreshTokenCookieOptions } from "../../../utils/cookie-options"
import { ILogoutUseCase } from "./i-logout-use-case"
import { LogoutArgs } from "./logout-args"

@Controller(Routes.auth)
export class LogoutController {
  constructor(
    @Inject(UseCases.logout) private readonly logout: ILogoutUseCase,
  ) {}

  @Post(Routes.logout)
  async LogoutUser(
    @Body() args: LogoutArgs,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const refreshToken =
      req.cookies[refreshKey] ?? req.body.refreshToken ?? null

    if (!refreshToken)
      throw new HttpException(
        {
          code: "invalid_input",
          payload: { refreshToken: "refresh_token token is required" },
        },
        HttpStatus.BAD_REQUEST,
      )

    const loggedOutUser = await this.logout.execute({ ...args, refreshToken })

    if (loggedOutUser.isLeft()) {
      const { code, message, status } = loggedOutUser.error
      throw new HttpException({ code, message }, status)
    }

    res.clearCookie(refreshKey, refreshTokenCookieOptions)
    return res.status(HttpStatus.OK).json(loggedOutUser.value)
  }
}
