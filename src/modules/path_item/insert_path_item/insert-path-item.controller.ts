import { Controller, Inject, Param, Post, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IInsertPathItemUseCase } from "./i-insert-path-item-use-case"
import { InsertPathItemParams } from "./insert-path-item-params"

// TODO: add /paths/:pathId to the routes

@Controller(Routes.pathItems)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class InsertPathItemController {
  constructor(
    @Inject(UseCases.insertNextPathItem)
    private readonly createPathItemUseCase: IInsertPathItemUseCase,
  ) {}

  @Post(":pathItemId/next_item/:nextItemId")
  async insertNextItem(@Param() args: InsertPathItemParams) {
    const insertedPathItem = await this.createPathItemUseCase.execute(args)

    if (insertedPathItem.isLeft()) {
      const { code, message, status } = insertedPathItem.error
      throw new HttpException({ code, message }, status)
    }

    return insertedPathItem.value
  }
}
