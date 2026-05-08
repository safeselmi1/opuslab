import {
  Controller,
  Get,
  Inject,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListPathItemsUseCase } from "./i-list-path-items-use-case"
import { ListPathItemsQuery } from "./list-path-items-query"

@Controller(Routes.paths)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator, Role.student, Role.admin))
export class ListPathItemsController {
  constructor(
    @Inject(UseCases.listPathItems)
    private readonly listPathItemsUseCase: IListPathItemsUseCase,
  ) {}

  @Get(`:pathId/${Routes.pathItems}`)
  async listPathItems(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Query() query: ListPathItemsQuery,
  ) {
    const pathItems = await this.listPathItemsUseCase.execute({
      ...query,
      pathId,
    })

    if (pathItems.isLeft()) {
      const { code, message, status } = pathItems.error
      throw new HttpException({ code, message }, status)
    }

    return { pathItems: pathItems.value }
  }
}
