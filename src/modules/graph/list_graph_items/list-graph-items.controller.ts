import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { TEntity } from "../config/graph.domain"
import { IListGraphItemsUseCase } from "./i-list-graph-items-use-case"
import { ListGraphItemsQuery } from "./list-graph-items-query"

@Controller(Routes.graph)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class ListGraphItemsController {
  constructor(
    @Inject(UseCases.listGraphItems)
    private readonly listGraphItemsUseCase: IListGraphItemsUseCase,
  ) {}

  @Get()
  async listGraphItems(@Query() query: ListGraphItemsQuery) {
    const graphItems = await this.listGraphItemsUseCase.execute({
      // @ts-expect-error it's totally fine to do this kind of index
      entityType: query.entityType ? TEntity[query.entityType] : undefined,
      neighborsOf: query.neighborsOf,
    })

    if (graphItems.isRight()) return { graphItems: graphItems.value }
  }
}
