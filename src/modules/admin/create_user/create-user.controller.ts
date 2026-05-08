import { Body, Controller, Inject, Post, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { CreateUserArgs } from "./create-user-args"
import { ICreateUserUseCase } from "./i-create-user-use-case"

@Controller(Routes.admins)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class CreateUserController {
  constructor(
    @Inject(UseCases.createUser)
    private readonly createUserUseCase: ICreateUserUseCase,
  ) {}

  @Post(Routes.users)
  async createUser(@Body() args: CreateUserArgs) {
    const createdUser = await this.createUserUseCase.execute(args)

    if (createdUser.isLeft()) {
      const { code, message, status } = createdUser.error
      throw new HttpException({ code, message }, status)
    }

    return createdUser.value
  }
}
