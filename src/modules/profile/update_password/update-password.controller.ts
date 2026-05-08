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
import { IUpdatePasswordUseCase } from "./i-update-password-use-case"
import { UpdatePasswordArgs } from "./update-password-args"

@Controller(Routes.profiles)
@UseGuards(new ConfirmedGuard())
export class UpdatePasswordController {
  constructor(
    @Inject(UseCases.updatePassword)
    private readonly updatePasswordUseCase: IUpdatePasswordUseCase,
  ) {}

  @Patch(Routes.passwords)
  async updatePassword(
    @Body() args: UpdatePasswordArgs,
    @Body("userId", ValidateMongoId) userId: string,
  ) {
    const updatedProfile = await this.updatePasswordUseCase.execute({
      ...args,
      userId,
    })

    if (updatedProfile.isLeft()) {
      const { code, message, status } = updatedProfile.error
      throw new HttpException({ code, message }, status)
    }

    return { updatedProfile: updatedProfile.value }
  }
}
