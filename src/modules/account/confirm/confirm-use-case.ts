import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { confirmEmailKey, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICacheRepo } from "../../cache/i-cache.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  ConfirmArgs,
  ConfirmResult,
  IConfirmUseCase,
} from "./i-confirm-use-case"

@Injectable()
export class ConfirmUseCase implements IConfirmUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.cache) private readonly confirmEmailCache: ICacheRepo<string>,
    private readonly translator: Translator,
  ) {}

  async execute(args: ConfirmArgs): Promise<ConfirmResult> {
    const existingUser = await this.userRepo.getById(args.loggedUserId)

    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const key = `${confirmEmailKey}_${args.loggedUserId}`
    const confirmationCodes = await this.confirmEmailCache.list(key)
    const isConfirmationCodeExist = confirmationCodes.find((code) => {
      const [_, existingCode] = code.split("-")
      return existingCode === args.confirmationCode
    })

    if (!isConfirmationCodeExist)
      return Left.create({
        code: "invalid_expired_code" as const,
        message: await this.translator.t("common.errors.invalid_expired_code"),
        status: HttpStatus.BAD_REQUEST,
      })

    await this.userRepo.save({
      ...existingUser,
      isConfirmed: true,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.email_confirmed"),
      payload: { userId: args.loggedUserId },
    })
  }
}
