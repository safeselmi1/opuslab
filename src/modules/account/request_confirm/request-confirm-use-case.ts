import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment/moment"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateRandomCode } from "../../../utils/random-code"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IRequestConfirmUseCase,
  RequestConfirmResult,
} from "./i-request-confirm-use-case"
import { IRequestConfirmEvent } from "./request-confirm.event"

@Injectable()
export class RequestConfirmUseCase implements IRequestConfirmUseCase {
  constructor(
    @Inject(Events.requestConfirm)
    private readonly requestConfirmEvent: IRequestConfirmEvent,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(loggedUserId: string): Promise<RequestConfirmResult> {
    const existingUser = await this.userRepo.getById(loggedUserId)
    // TODO: throw already confirmed error
    if (!existingUser || existingUser.isConfirmed)
      return Left.create({
        code: "invalid_operation" as const,
        message: await this.translator.t("common.errors.invalid_operation"),
        status: HttpStatus.BAD_REQUEST,
      })

    const expiresIn = moment()
      .add(process.env.VERIFY_EMAIL_EXPIRATION_MINUTES, "m")
      .valueOf()
    const confirmationCode = generateRandomCode(5)

    await this.requestConfirmEvent.newConfirmEmailRequest({
      confirmationCode,
      expiresIn,
      userId: loggedUserId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.confirmation_code_sent"),
      payload: { expiresIn, userId: loggedUserId },
    })
  }
}
