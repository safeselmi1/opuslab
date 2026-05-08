import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IHash } from "../../../providers/hashing"
import { Events, Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IUpdatePasswordUseCase,
  UpdatePasswordArgs,
  UpdatePasswordResult,
} from "./i-update-password-use-case"
import { IPasswordUpdatedEvent } from "./password-updated-event"

@Injectable()
export class UpdatePasswordUseCase implements IUpdatePasswordUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Providers.hash) private readonly hashService: IHash,
    @Inject(Events.passwordUpdated)
    private readonly passwordUpdatedEvent: IPasswordUpdatedEvent,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdatePasswordArgs): Promise<UpdatePasswordResult> {
    const existingUser = await this.userRepo.getById(args.userId)
    if (!existingUser)
      return Left.create({
        code: "invalid_credentials" as const,
        message: await this.translator.t("common.errors.invalid_credentials"),
        status: HttpStatus.BAD_REQUEST,
      })

    const isValidPassword = await this.hashService.compare(
      args.userPassword,
      existingUser.password,
    )
    if (!isValidPassword)
      return Left.create({
        code: "invalid_credentials" as const,
        message: await this.translator.t("common.errors.invalid_credentials"),
        status: HttpStatus.BAD_REQUEST,
      })

    await this.userRepo.save({
      ...existingUser,
      password: await this.hashService.hash(args.newPassword),
      updatedAt: new Date(),
    })

    await this.passwordUpdatedEvent.newPasswordUpdated({
      userId: existingUser.userId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.password_updated_successfully",
      ),
      payload: { userId: args.userId },
    })
  }
}
