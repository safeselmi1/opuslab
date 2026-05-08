import {
  Body,
  Controller,
  HttpException,
  Inject,
  Patch,
  UseGuards,
} from "@nestjs/common"
import { ConfirmedGuard } from "src/common/confirmed.guard"
import { ValidateMongoId } from "src/common/validate-mongo-id.pipe"
import { Routes, UseCases } from "src/utils/constants"

import { IUpdateLanguageUseCase } from "./i-update-language-use-case"
import { UpdateLanguageArgs } from "./update-language-args"

@Controller(Routes.profiles)
@UseGuards(new ConfirmedGuard())
export class UpdateLanguageController {
  constructor(
    @Inject(UseCases.updateLanguage)
    private readonly updateLanguageUseCase: IUpdateLanguageUseCase,
  ) {}

  @Patch(Routes.languages)
  async updateLanguage(
    @Body() args: UpdateLanguageArgs,
    @Body("userId", ValidateMongoId) userId: string,
  ) {
    const result = await this.updateLanguageUseCase.execute({
      preferredLanguage: args.preferredLanguage,
      userId,
    })

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }

    return result.value
  }
}
