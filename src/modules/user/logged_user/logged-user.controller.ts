import { Body, Controller, Get, HttpException, Inject } from "@nestjs/common"

import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Routes, UseCases } from "../../../utils/constants"
import { ILoggedUserUseCase } from "./i-logged-user-use-case"

@Controller(Routes.users)
export class LoggedUserController {
  constructor(
    @Inject(UseCases.loggedUser)
    private readonly loggedUserUseCase: ILoggedUserUseCase,
  ) {}

  @Get(Routes.logged)
  async getLoggedUser(@Body("userId", ValidateMongoId) loggedUserId: string) {
    const loggedUser = await this.loggedUserUseCase.execute(loggedUserId)
    if (loggedUser.isLeft()) {
      const { code, message, status } = loggedUser.error
      throw new HttpException({ code, message }, status)
    }

    return { user: loggedUser.value }
  }
}
