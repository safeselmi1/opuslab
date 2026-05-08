import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListUsersUseCase } from "./i-list-users-use-case"
import { ListUsersQuery } from "./list-users-query"

@Controller(Routes.users)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin, Role.sales))
export class ListUsersController {
  constructor(
    @Inject(UseCases.listUsers)
    private readonly listUsersUseCase: IListUsersUseCase,
  ) {}

  @Get()
  async listUsers(@Query() query: ListUsersQuery) {
    const response = await this.listUsersUseCase.execute({ role: query.role })

    if (response.isLeft()) {
      const { code, message, status } = response.error
      throw new HttpException({ code, message }, status)
    }

    return { users: response.value }
  }
}
