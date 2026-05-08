import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetGraphItemUseCase } from "./i-get-graph-item-use-case"

@Controller(Routes.graph)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class GetGraphItemController {
  constructor(
    @Inject(UseCases.getGraphItem)
    private readonly getGraphItemUseCase: IGetGraphItemUseCase,
  ) {}

  @Get(":graphId")
  async getGraphItem(@Param("graphId") graphId: string) {
    const graphItem = await this.getGraphItemUseCase.execute(graphId)

    if (graphItem.isLeft()) {
      const { code, message, status } = graphItem.error
      throw new HttpException({ code, message }, status)
    }

    return { graphItem: graphItem.value }
  }
}
