import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedCheckpoint } from "./completed-checkpoint.domain"
import { CompletedCheckpointDTO } from "./completed-checkpoint.dto"

@Injectable()
export class CompletedCheckpointMapper
  implements IMapper<CompletedCheckpoint, CompletedCheckpointDTO>
{
  toDomain(raw: any): CompletedCheckpoint {
    return new CompletedCheckpoint(
      raw.path.toString(),
      raw.student.toString(),
      raw.checkpoint.toString(),
      raw.submission,
      raw.isCompleted,
      raw.passedTime,
      raw.score,
      new Date(raw.startedAt),
      raw.submittedAt && new Date(raw.submittedAt),
    )
  }

  toDTO(domain: CompletedCheckpoint): CompletedCheckpointDTO {
    return new CompletedCheckpointDTO(
      domain.path,
      domain.student,
      domain.checkpoint,
      domain.submission,
      domain.isCompleted,
      domain.passedTime,
      domain.score,
      domain.startedAt,
      domain.submittedAt,
    )
  }

  toPersistence(domain: CompletedCheckpoint) {
    return {
      checkpoint: new Types.ObjectId(domain.checkpoint),
      isCompleted: domain.isCompleted,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      score: domain.score,
      startedAt: domain.startedAt,
      student: new Types.ObjectId(domain.student),
      submission: domain.submission,
      submittedAt: domain.submittedAt,
    }
  }
}
