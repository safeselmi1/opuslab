import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NestMiddleware,
} from "@nestjs/common"
import { NextFunction, Request, Response } from "express"
import { Translator } from "src/modules/translator/translator.service"
import { IUserRepo } from "src/modules/user/config/i-user.repo"
import { Repos } from "src/utils/constants"

@Injectable()
export class LoggedMiddleware implements NestMiddleware {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const { userId } = req.body || {}
    const existingUser = await this.userRepo.getById(userId)
    if (!existingUser) {
      const userDoesNotExist = new HttpException(
        {
          code: "user_not_found",
          message: await this.translator.t(
            "common.errors.logged_user_not_found",
          ),
        },
        HttpStatus.BAD_REQUEST,
      )
      return next(userDoesNotExist)
    }

    if (!req.body) req.body = {}
    Object.assign(req.body, { loggedUser: existingUser })
    return next()
  }
}
