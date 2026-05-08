import {
  Body,
  Controller,
  Inject,
  Param,
  Patch,
  UseGuards,
} from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { PositionValidator } from "../../../common/position.validator"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateGraphItemPositionUseCase } from "./i-update-graph-item-position-use-case"

@Controller(Routes.graph)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateGraphItemPositionController {
  constructor(
    @Inject(UseCases.updateGraphItemPosition)
    private readonly updateGraphItemUseCase: IUpdateGraphItemPositionUseCase,
  ) {}

  @Patch(`:graphId/${Routes.position}`)
  async updateGraphItemPosition(
    @Param("graphId", ValidateMongoId) graphId: string,
    @Body() args: PositionValidator,
  ) {
    const updatedGraphItem = await this.updateGraphItemUseCase.execute({
      ...args,
      graphId,
    })

    if (updatedGraphItem.isLeft()) {
      const { code, message, status } = updatedGraphItem.error
      throw new HttpException({ code, message }, status)
    }

    return updatedGraphItem.value
  }
}
