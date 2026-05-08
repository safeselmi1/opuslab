import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment/moment"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos, resetPasswordKey } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateRandomCode } from "../../../utils/random-code"
import { ICacheRepo } from "../../cache/i-cache.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IRequestResetPasswordUseCase,
  RequestResetPasswordResult,
} from "./i-request-reset-password-use-case"
import { IRequestResetPasswordEvent } from "./request-reset-password.event"

@Injectable()
export class RequestResetPasswordUseCase
  implements IRequestResetPasswordUseCase
{
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Events.requestResetPassword)
    private readonly requestResetPasswordEvent: IRequestResetPasswordEvent,
    @Inject(Repos.cache) private readonly cacheRepository: ICacheRepo<number>,
    private readonly translator: Translator,
  ) {}

  async execute(userEmail: string): Promise<RequestResetPasswordResult> {
    const existingUser = await this.userRepo.getByEmail(userEmail)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t(
          "common.errors.user_not_found_invalid_credentials",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const code = generateRandomCode(5)
    const expiresIn = moment().add(
      process.env.REQUEST_RESET_PASSWORD_EXPIRATION_MINUTES,
      "m",
    )

    await this.requestResetPasswordEvent.newResetPasswordRequest({
      code,
      expiresIn: expiresIn.calendar(),
      userId: existingUser.userId,
    })

    const key = `${resetPasswordKey}_${existingUser.userId}`
    await this.cacheRepository.push(key, code)

    return Right.create({ expiresIn: expiresIn.valueOf() })
  }
}
