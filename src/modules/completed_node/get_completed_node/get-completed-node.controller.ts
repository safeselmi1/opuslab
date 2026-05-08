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
import { IGetCompletedNodeUseCase } from "./i-get-completed-node-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetCompletedNodeController {
  constructor(
    @Inject(UseCases.getCompletedNode)
    private readonly getCompletedNodeUseCase: IGetCompletedNodeUseCase,
  ) {}
  @Get(
    `${Routes.paths}/:pathId/${Routes.entities}/:entityId/${Routes.progress}`,
  )
  async getCompletedNode(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("entityId", ValidateMongoId) entityId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const completedNode = await this.getCompletedNodeUseCase.execute({
      entityId,
      pathId,
      studentId,
    })

    if (completedNode.isLeft()) {
      const { code, message, status } = completedNode.error
      throw new HttpException({ code, message }, status)
    }

    return { completedNode: completedNode.value }
  }
}
