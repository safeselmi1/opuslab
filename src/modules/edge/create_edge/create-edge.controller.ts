import {
  Body,
  Controller,
  HttpException,
  Inject,
  Post,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { CreateEdgeArgs } from "./create-edge-args"
import { ICreateEdgeUseCase } from "./i-create-edge-use-case"

@Controller(Routes.edges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreateEdgeController {
  constructor(
    @Inject(UseCases.createEdge)
    private readonly createEdgeUseCase: ICreateEdgeUseCase,
  ) {}

  @Post()
  async createEdge(@Body() args: CreateEdgeArgs) {
    const createdEdge = await this.createEdgeUseCase.execute(args)

    if (createdEdge.isLeft()) {
      const { code, message, status } = createdEdge.error
      throw new HttpException({ code, message }, status)
    }

    return createdEdge.value
  }
}
