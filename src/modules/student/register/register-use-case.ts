import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"
import { IUserRepo } from "src/modules/user/config/i-user.repo"
import { User } from "src/modules/user/config/user.domain"
import { IHash } from "src/providers/hashing"
import {
  defaultAvatarURL,
  defaultLanguage,
  Events,
  Providers,
  Repos,
  Role,
} from "src/utils/constants"
import { Left, Right } from "src/utils/either"
import { generateId } from "src/utils/generate-id"

import { INewUserExistEvent } from "../../user/new_user_exist/new-user-exist.event"
import {
  IRegisterUseCase,
  RegisterArgs,
  RegisterResult,
} from "./i-register-use-case"

@Injectable()
export class StudentService implements IRegisterUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Providers.hash) private readonly hashService: IHash,
    @Inject(Events.newUserExist)
    private readonly newUserExistEvent: INewUserExistEvent,
    private readonly translator: Translator,
  ) {}

  async execute(args: RegisterArgs): Promise<RegisterResult> {
    const existingUser = await this.userRepo.getByEmail(args.email)
    if (existingUser)
      return Left.create({
        code: "taken_credentials" as const,
        message: await this.translator.t("common.errors.email_already_taken"),
        status: HttpStatus.CONFLICT,
      })

    const newStudent = await this.userFactory(args)
    await this.userRepo.save(newStudent)
    await this.newUserExistEvent.newUserExist({ userId: newStudent.userId })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.student_registered_successfully",
      ),
      payload: { userId: newStudent.userId },
    })
  }

  private async userFactory(args: RegisterArgs): Promise<User> {
    const createdAt = new Date()

    return {
      ...args,
      avatarURL: defaultAvatarURL,
      createdAt,
      deletedAt: undefined,
      isConfirmed: false,
      password: await this.hashService.hash(args.password),
      preferredLanguage: defaultLanguage,
      role: Role.student,
      updatedAt: createdAt,
      userId: generateId(),
    }
  }
}
