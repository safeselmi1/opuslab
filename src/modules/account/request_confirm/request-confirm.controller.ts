import { Body, Controller, HttpException, Inject, Post } from "@nestjs/common"

import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Routes, UseCases } from "../../../utils/constants"
import { IRequestConfirmUseCase } from "./i-request-confirm-use-case"

@Controller(Routes.accounts)
export class RequestConfirmController {
  constructor(
    @Inject(UseCases.requestConfirm)
    private readonly requestConfirmService: IRequestConfirmUseCase,
  ) {}

  @Post(Routes.requests)
  async requestConfirmEmail(
    @Body("userId", ValidateMongoId) loggedUserId: string,
  ) {
    const confirmEmailRequest =
      await this.requestConfirmService.execute(loggedUserId)

    if (confirmEmailRequest.isLeft()) {
      const { code, message, status } = confirmEmailRequest.error
      throw new HttpException({ code, message }, status)
    }

    return confirmEmailRequest.value
  }
}
