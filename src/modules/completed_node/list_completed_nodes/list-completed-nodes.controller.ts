import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListCompletedNodesUseCase } from "./i-list-completed-nodes-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListCompletedNodesController {
  constructor(
    @Inject(UseCases.listCompletedNodes)
    private readonly listCompletedNodesUseCase: IListCompletedNodesUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.completedNodes}`)
  async getCompletedNode(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const completedNodes = await this.listCompletedNodesUseCase.execute({
      pathId,
      studentId,
    })

    if (completedNodes.isLeft()) {
      const { code, message, status } = completedNodes.error
      throw new HttpException({ code, message }, status)
    }

    return { completedNodes: completedNodes.value }
  }
}
