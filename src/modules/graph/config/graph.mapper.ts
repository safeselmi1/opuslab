import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Graph } from "./graph.domain"
import { GraphDTO } from "./graph.dto"

@Injectable()
export class GraphMapper implements IMapper<Graph, GraphDTO> {
  toDomain(raw: any): Graph {
    return new Graph(
      raw._id.toString(),
      { x: raw.position.x, y: raw.position.y },
      raw.entity.toString(),
      raw.entityType,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Graph): GraphDTO {
    return new GraphDTO(
      domain.graphId,
      domain.position,
      domain.entity,
      domain.entityType,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Graph) {
    return {
      _id: new Types.ObjectId(domain.graphId),
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      entity: new Types.ObjectId(domain.entity),
      entityType: domain.entityType,
      position: { x: domain.position.x, y: domain.position.y },
      updatedAt: domain.updatedAt,
    }
  }
}
