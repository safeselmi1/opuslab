import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IHash } from "../../../providers/hashing"
import {
  defaultAvatarURL,
  defaultLanguage,
  Events,
  Providers,
  Repos,
} from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  CreateUserResult,
  ICreateUserUseCase,
  NewUserArgs,
} from "./i-create-user-use-case"
import { IUserCreatedEvent } from "./user-created.event"

@Injectable()
export class CreateUserUseCase implements ICreateUserUseCase {
  constructor(
    @Inject(Events.userCreated)
    private readonly userCreatedEvent: IUserCreatedEvent,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Providers.hash) private readonly hashService: IHash,
    private readonly translator: Translator,
  ) {}

  async execute(args: NewUserArgs): Promise<CreateUserResult> {
    const existingUser = await this.userRepo.getByEmail(args.email)
    if (existingUser)
      return Left.create({
        code: "taken_credentials" as const,
        message: await this.translator.t("common.errors.taken_credentials"),
        status: HttpStatus.CONFLICT,
      })

    const createdAt = new Date()

    const createdUser = await this.userRepo.save({
      ...args,
      avatarURL: defaultAvatarURL,
      createdAt,
      deletedAt: undefined,
      isConfirmed: false,
      password: await this.hashService.hash(args.password),
      preferredLanguage: defaultLanguage,
      role: args.targetRole,
      updatedAt: createdAt,
      userId: generateId(),
    })

    await this.userCreatedEvent.newUserCreated({
      password: args.password,
      userId: createdUser.userId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.user_created"),
      payload: { userId: createdUser.userId },
    })
  }
}
