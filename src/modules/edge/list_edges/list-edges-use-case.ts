import { Inject, Injectable } from "@nestjs/common"
import { IMapper } from "src/common/mapper"
import { Mappers, Repos } from "src/utils/constants"
import { Right } from "src/utils/either"

import { Edge } from "../config/edge.domain"
import { EdgeDTO } from "../config/edge.dto"
import { IEdgeRepo } from "../config/i-edge.repo"
import { IListEdgesUseCase, ListEdgesResult } from "./i-list-edges-use-case"

@Injectable()
export class ListEdgesUseCase implements IListEdgesUseCase {
  constructor(
    @Inject(Repos.edge) private readonly edgeRepo: IEdgeRepo,
    @Inject(Mappers.edge) private readonly edgeMapper: IMapper<Edge, EdgeDTO>,
  ) {}

  async execute(): Promise<ListEdgesResult> {
    const edges = await this.edgeRepo.list()
    const mappedEdges = edges.map(this.edgeMapper.toDTO)
    return Right.create(mappedEdges)
  }
}
