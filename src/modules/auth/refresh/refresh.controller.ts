import {
  Body,
  Controller,
  Headers,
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
import { IRefreshUseCase } from "./i-refresh-use-case"
import { RefreshArgs } from "./refresh-args"

@Controller(Routes.auth)
export class RefreshController {
  constructor(
    @Inject(UseCases.refresh) private readonly refresh: IRefreshUseCase,
  ) {}

  @Post(Routes.refresh)
  async refreshToken(
    @Body() args: RefreshArgs,
    @Headers("user-agent") userAgent: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const refreshToken = req.cookies[refreshKey] ?? args.refreshToken ?? null

    if (!refreshToken)
      throw new HttpException(
        {
          code: "invalid_input",
          payload: { refreshToken: "refresh_token token is required" },
        },
        HttpStatus.BAD_REQUEST,
      )

    const loggedUser = await this.refresh.execute({
      refreshToken: refreshToken,
      userAgent,
    })

    if (loggedUser.isLeft()) {
      const { code, message, status } = loggedUser.error
      throw new HttpException({ code, message }, status)
    }

    res.cookie(refreshKey, loggedUser.value.refresh.token, {
      ...refreshTokenCookieOptions,
      expires: loggedUser.value.refresh.expiresIn,
    })

    return res.status(HttpStatus.OK).send(loggedUser.value)
  }
}
