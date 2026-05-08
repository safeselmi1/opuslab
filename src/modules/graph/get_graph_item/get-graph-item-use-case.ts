import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Graph } from "../config/graph.domain"
import { GraphDTO } from "../config/graph.dto"
import { IGraphRepo } from "../config/i-graph.repo"
import {
  GetGraphItemResult,
  IGetGraphItemUseCase,
} from "./i-get-graph-item-use-case"

@Injectable()
export class GetGraphItemUseCase implements IGetGraphItemUseCase {
  constructor(
    @Inject(Mappers.graph)
    private readonly graphMapper: IMapper<Graph, GraphDTO>,
    @Inject(Repos.graph) private readonly graphRepo: IGraphRepo,
    private readonly translator: Translator,
  ) {}

  async execute(graphId: string): Promise<GetGraphItemResult> {
    const item = await this.graphRepo.getById(graphId)
    if (!item)
      return Left.create({
        code: "graph_not_found" as const,
        message: await this.translator.t(
          "common.errors.graph_item_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedGraph = this.graphMapper.toDTO(item)
    return Right.create(mappedGraph)
  }
}
