import {
  Body,
  Controller,
  HttpException,
  Inject,
  Patch,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Routes, UseCases } from "../../../utils/constants"
import { IUpdateEmailUseCase } from "./i-update-email-use-case"
import { UpdateEmailArgs } from "./update-email-args"

@Controller(Routes.profiles)
@UseGuards(new ConfirmedGuard())
export class UpdateEmailController {
  constructor(
    @Inject(UseCases.updateEmail)
    private updateEmailUseCase: IUpdateEmailUseCase,
  ) {}

  @Patch(Routes.emails)
  async updateEmail(
    @Body() args: UpdateEmailArgs,
    @Body("userId", ValidateMongoId) userId: string,
  ) {
    const updatedEmail = await this.updateEmailUseCase.execute({
      ...args,
      userId,
    })

    if (updatedEmail.isLeft()) {
      const { code, message, status } = updatedEmail.error
      throw new HttpException({ code, message }, status)
    }

    return updatedEmail.value
  }
}
