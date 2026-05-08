import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetUserDetailsUseCase } from "./i-get-user-details-use-case"

@Controller(Routes.users)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin, Role.sales, Role.instructor))
export class GetUserDetailsController {
  constructor(
    @Inject(UseCases.getUserDetails)
    private readonly getUserDetailsUseCase: IGetUserDetailsUseCase,
  ) {}

  @Get(":userId")
  async getUserDetails(@Param("userId", ValidateMongoId) userId: string) {
    const response = await this.getUserDetailsUseCase.execute(userId)

    if (response.isLeft()) {
      const { code, message, status } = response.error
      throw new HttpException({ code, message }, status)
    }

    return { user: response.value }
  }
}
