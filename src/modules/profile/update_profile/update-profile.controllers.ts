import {
  Body,
  Controller,
  HttpException,
  Inject,
  Put,
  UseGuards,
} from "@nestjs/common"
import { ConfirmedGuard } from "src/common/confirmed.guard"
import { Routes, UseCases } from "src/utils/constants"

import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { IUpdateProfileUseCase } from "./i-update-profile-use-case"
import { UpdateProfileArgs } from "./update-profile-args"

@Controller(Routes.profiles)
@UseGuards(new ConfirmedGuard())
export class UpdateProfileController {
  constructor(
    @Inject(UseCases.updateProfile)
    private readonly updateProfileUseCase: IUpdateProfileUseCase,
  ) {}

  @Put()
  async updateProfile(
    @Body() args: UpdateProfileArgs,
    @Body("userId", ValidateMongoId) userId: string,
  ) {
    const updatedProfile = await this.updateProfileUseCase.execute({
      ...args,
      userId,
    })

    if (updatedProfile.isLeft()) {
      const { code, message, status } = updatedProfile.error
      throw new HttpException({ code, message }, status)
    }

    return updatedProfile.value
  }
}
