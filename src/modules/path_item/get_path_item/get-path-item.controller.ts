import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetPathItemUseCase } from "./i-get-path-item-use-case"

// TODO: add /paths/:pathId to the route

@Controller(Routes.pathItems)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator, Role.student, Role.admin))
export class GetPathItemController {
  constructor(
    @Inject(UseCases.getPathItem)
    private readonly getPathItemUseCase: IGetPathItemUseCase,
  ) {}

  @Get(":pathItemId")
  async getPathItem(@Param("pathItemId", ValidateMongoId) pathItemId: string) {
    const pathItem = await this.getPathItemUseCase.execute(pathItemId)

    if (pathItem.isLeft()) {
      const { code, message, status } = pathItem.error
      throw new HttpException({ code, message }, status)
    }

    return { pathItem: pathItem.value }
  }
}
