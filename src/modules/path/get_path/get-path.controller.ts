import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetPathUseCase } from "./i-get-path-use-case"

@Controller(Routes.paths)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator, Role.admin, Role.sales))
export class GetPathController {
  constructor(
    @Inject(UseCases.getPath)
    private readonly getPathUseCase: IGetPathUseCase,
  ) {}

  @Get(":pathId")
  async createPath(@Param("pathId", ValidateMongoId) pathId: string) {
    const path = await this.getPathUseCase.execute(pathId)

    if (path.isLeft()) {
      const { code, message, status } = path.error
      throw new HttpException({ code, message }, status)
    }

    return { path: path.value }
  }
}
