import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IWhiteListRepo } from "../../access/i-white-list.repo"
import { IRefreshTokenRepo } from "../../refresh_token/i-refresh-token.repo"
import { ILogoutUseCase, LogoutArgs, LogoutResult } from "./i-logout-use-case"

@Injectable()
export class LogoutUseCase implements ILogoutUseCase {
  constructor(
    @Inject(Repos.whiteList) private readonly whiteListRepo: IWhiteListRepo,
    @Inject(Repos.refresh) private readonly refreshRepo: IRefreshTokenRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: LogoutArgs): Promise<LogoutResult> {
    try {
      await this.whiteListRepo.remove(args.userId, args.accessToken)
      await this.refreshRepo.remove(args.refreshToken)
      return Right.create({
        isSuccess: true,
        message: await this.translator.t(
          "common.success.logged_out_successfully",
        ),
        payload: { userId: args.userId },
      })
    } catch (error) {
      return Left.create({
        code: "internal_server_error" as const,
        message: await this.translator.t("common.errors.internal_server_error"),
        status: HttpStatus.INTERNAL_SERVER_ERROR,
      })
    }
  }
}
