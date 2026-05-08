import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"
import { IHash } from "src/providers/hashing"
import { Events, Providers, Repos, resetPasswordKey } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { ICacheRepo } from "../../cache/i-cache.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IResetPasswordUseCase,
  ResetPasswordArgs,
  ResetPasswordResult,
} from "./i-reset-password-use-case"
import { IResetPasswordEvent } from "./reset-password.event"

@Injectable()
export class ResetPasswordUseCase implements IResetPasswordUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Events.resetPassword)
    private readonly resetPasswordEvent: IResetPasswordEvent,
    @Inject(Repos.cache) private readonly cacheRepository: ICacheRepo<number>,
    @Inject(Providers.hash) private readonly hashService: IHash,
    private readonly translator: Translator,
  ) {}

  async execute(args: ResetPasswordArgs): Promise<ResetPasswordResult> {
    const existingUser = await this.userRepo.getByEmail(args.email)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const key = `${resetPasswordKey}_${existingUser.userId}`
    const codePosition = await this.cacheRepository.search(key, args.code)
    if (codePosition < 0)
      return Left.create({
        code: "invalid_operation" as const,
        message: await this.translator.t(
          "common.errors.invalid_confirmation_code",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const updatedUser = await this.userRepo.save({
      ...existingUser,
      password: await this.hashService.hash(args.newPassword),
      updatedAt: new Date(),
    })

    await this.resetPasswordEvent.newPasswordUpdated({
      userId: updatedUser.userId,
    })
    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.password_changed_successfully",
      ),
      payload: { userId: updatedUser.userId },
    })
  }
}
