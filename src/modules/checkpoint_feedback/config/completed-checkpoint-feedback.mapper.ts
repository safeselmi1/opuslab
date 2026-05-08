import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { CompletedCheckpointFeedback } from "./completed-checkpoint-feedback.domain"
import { CompletedCheckpointFeedbackDTO } from "./completed-checkpoint-feedback.dto"

@Injectable()
export class CompletedCheckpointFeedbackMapper
  implements
    IMapper<CompletedCheckpointFeedback, CompletedCheckpointFeedbackDTO>
{
  toDomain(raw: any): CompletedCheckpointFeedback {
    return new CompletedCheckpointFeedback(
      raw.path.toString(),
      raw.checkpoint.toString(),
      raw.student.toString(),
      raw.feedback,
      raw.score,
      raw.survey,
      new Date(raw.evaluatedAt),
    )
  }

  toDTO(domain: CompletedCheckpointFeedback): CompletedCheckpointFeedbackDTO {
    return new CompletedCheckpointFeedbackDTO(
      domain.path,
      domain.checkpoint,
      domain.student,
      domain.feedback,
      domain.score,
      domain.survey,
      domain.evaluatedAt,
    )
  }

  toPersistence(domain: CompletedCheckpointFeedback) {
    return {
      checkpoint: new Types.ObjectId(domain.checkpoint),
      evaluatedAt: domain.evaluatedAt,
      feedback: domain.feedback,
      path: new Types.ObjectId(domain.path),
      score: domain.score,
      student: new Types.ObjectId(domain.student),
      survey: domain.survey,
    }
  }
}
