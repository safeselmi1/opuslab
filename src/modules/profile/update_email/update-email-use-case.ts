import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IHash } from "../../../providers/hashing"
import { Events, Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IUserRepo } from "../../user/config/i-user.repo"
import { IEmailUpdatedEvent } from "./email-updated-event"
import {
  IUpdateEmailUseCase,
  UpdateEmailArgs,
  UpdateEmailResult,
} from "./i-update-email-use-case"

@Injectable()
export class UpdateEmailUseCase implements IUpdateEmailUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Providers.hash) private readonly hashService: IHash,
    @Inject(Events.emailUpdated)
    private readonly emailUpdatedEvent: IEmailUpdatedEvent,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateEmailArgs): Promise<UpdateEmailResult> {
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
      email: args.newEmail,
      updatedAt: new Date(),
    })

    await this.emailUpdatedEvent.newEmailUpdated({
      newEmail: args.newEmail,
      oldEmail: existingUser.email,
      userId: existingUser.userId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.errors.email_updated_successfully",
      ),
      payload: { userId: args.userId },
    })
  }
}
