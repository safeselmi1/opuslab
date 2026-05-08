import {
  Body,
  Controller,
  Delete,
  HttpException,
  Inject,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { DeleteEdgeArgs } from "./delete-edge-args"
import { IDeleteEdgeUseCase } from "./i-delete-edge-use-case"

@Controller(Routes.edges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class DeleteEdgeController {
  constructor(
    @Inject(UseCases.deleteEdge)
    private readonly deleteEdgeUseCase: IDeleteEdgeUseCase,
  ) {}

  @Delete()
  async deleteEdge(@Body() args: DeleteEdgeArgs) {
    const deletedEdge = await this.deleteEdgeUseCase.execute(args)

    if (deletedEdge.isLeft()) {
      const { code, message, status } = deletedEdge.error
      throw new HttpException({ code, message }, status)
    }

    return deletedEdge.value
  }
}
