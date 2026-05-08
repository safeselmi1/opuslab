import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Edge } from "./edge.domain"
import { EdgeDTO } from "./edge.dto"

@Injectable()
export class EdgeMapper implements IMapper<Edge, EdgeDTO> {
  toDomain(raw: any): Edge {
    return new Edge(
      raw._id.toString(),
      raw.source.toString(),
      raw.target.toString(),
    )
  }

  toDTO(domain: Edge): EdgeDTO {
    return new EdgeDTO(domain.edgeId, domain.source, domain.target)
  }

  toPersistence(domain: Edge) {
    return {
      _id: new Types.ObjectId(domain.edgeId),
      source: new Types.ObjectId(domain.source),
      target: new Types.ObjectId(domain.target),
    }
  }
}
