import { Controller, Get, Inject, UseGuards } from "@nestjs/common"
import { ConfirmedGuard } from "src/common/confirmed.guard"
import { RoleGuard } from "src/common/role.guard"
import { Role, Routes, UseCases } from "src/utils/constants"

import { IListEdgesUseCase } from "./i-list-edges-use-case"

@Controller(Routes.edges)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class ListEdgesController {
  constructor(
    @Inject(UseCases.listEdges)
    private readonly listEdgesUseCase: IListEdgesUseCase,
  ) {}

  @Get()
  async listEdges() {
    const edges = await this.listEdgesUseCase.execute()
    if (edges.isRight()) return { edges: edges.value }
  }
}
