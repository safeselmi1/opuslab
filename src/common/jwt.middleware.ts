import {
  HttpException,
  HttpStatus,
  Inject,
  Injectable,
  NestMiddleware,
} from "@nestjs/common"
import { NextFunction, Request, Response } from "express"
import { IAccessService } from "src/modules/access/i-access.services"
import { Translator } from "src/modules/translator/translator.service"
import { UseCases } from "src/utils/constants"

@Injectable()
export class JwtMiddleware implements NestMiddleware {
  constructor(
    @Inject(UseCases.access) private readonly accessService: IAccessService,
    private readonly translator: Translator,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const authorization = req.headers["authorization"]

    if (!authorization) {
      const authHeaderDoesNotExist = new HttpException(
        {
          code: "invalid_token",
          message: await this.translator.t(
            "common.errors.authorization_required",
          ),
        },
        HttpStatus.BAD_REQUEST,
      )

      return next(authHeaderDoesNotExist)
    }

    const tokenPayload = await this.accessService.verifyToken(authorization)

    if (tokenPayload.isLeft()) {
      const { code, message, status } = tokenPayload.error
      const invalidToken = new HttpException({ code, message }, status)
      return next(invalidToken)
    }

    if (!req.body) req.body = {}
    Object.assign(req.body, {
      ...tokenPayload.value,
      accessToken: authorization.split(" ")[1],
    })
    next()
  }
}
