import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { Graph } from "../config/graph.domain"
import { GraphDTO } from "../config/graph.dto"
import { IGraphRepo } from "../config/i-graph.repo"
import {
  IListGraphItemsUseCase,
  ListGraphItemsArgs,
  ListGraphItemsResult,
} from "./i-list-graph-items-use-case"

@Injectable()
export class ListGraphItemsUseCase implements IListGraphItemsUseCase {
  constructor(
    @Inject(Mappers.graph)
    private readonly graphMapper: IMapper<Graph, GraphDTO>,
    @Inject(Repos.graph) private readonly graphRepo: IGraphRepo,
  ) {}

  async execute(args: ListGraphItemsArgs): Promise<ListGraphItemsResult> {
    const items = await this.graphRepo.list(args)
    const mappedGraphItems = items.map(this.graphMapper.toDTO)
    return Right.create(mappedGraphItems)
  }
}
