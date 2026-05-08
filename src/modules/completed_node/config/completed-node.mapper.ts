import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedNode } from "./completed-node.domain"
import { CompletedNodeDTO } from "./completed-node.dto"

@Injectable()
export class CompletedNodeMapper
  implements IMapper<CompletedNode, CompletedNodeDTO>
{
  toDomain(raw: any): CompletedNode {
    return new CompletedNode(
      raw.path.toString(),
      raw.student.toString(),
      raw.entityType,
      raw.entity.toString(),
      raw.isCompleted,
      raw.passedTime,
      raw.score,
      new Date(raw.startedAt),
      raw.endedAt && new Date(raw.endedAt),
    )
  }

  toDTO(domain: CompletedNode): CompletedNodeDTO {
    return new CompletedNodeDTO(
      domain.path,
      domain.student,
      domain.entityType,
      domain.entity,
      domain.isCompleted,
      domain.passedTime,
      domain.score,
      domain.startedAt,
      domain.endedAt,
    )
  }

  toPersistence(domain: CompletedNode) {
    return {
      endedAt: domain.endedAt,
      entity: new Types.ObjectId(domain.entity),
      entityType: domain.entityType,
      isCompleted: domain.isCompleted,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      score: domain.score,
      startedAt: domain.startedAt,
      student: new Types.ObjectId(domain.student),
    }
  }
}
