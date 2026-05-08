import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"
import { Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IUpdateLanguageUseCase,
  UpdateLanguageArgs,
  UpdateLanguageResult,
} from "./i-update-language-use-case"

@Injectable()
export class UpdateLanguageUseCase implements IUpdateLanguageUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateLanguageArgs): Promise<UpdateLanguageResult> {
    const existingUser = await this.userRepo.getById(args.userId)

    if (!existingUser) {
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    await this.userRepo.save({
      ...existingUser,
      preferredLanguage: args.preferredLanguage,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.language_updated_successfully",
      ),
      payload: { userId: args.userId },
    })
  }
}
