import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { MaterialSubmissionFeedback } from "./material-submission-feedback.domain"
import { MaterialSubmissionFeedbackDTO } from "./material-submission-feedback.dto"

@Injectable()
export class MaterialSubmissionFeedbackMapper
  implements IMapper<MaterialSubmissionFeedback, MaterialSubmissionFeedbackDTO>
{
  toDomain(raw: any): MaterialSubmissionFeedback {
    return new MaterialSubmissionFeedback(
      raw.cohort.toString(),
      raw.material.toString(),
      raw.student.toString(),
      raw.feedback,
      raw.score,
      raw.survey,
      new Date(raw.evaluatedAt),
    )
  }

  toDTO(domain: MaterialSubmissionFeedback): MaterialSubmissionFeedbackDTO {
    return new MaterialSubmissionFeedbackDTO(
      domain.cohort,
      domain.material,
      domain.student,
      domain.feedback,
      domain.score,
      domain.survey,
      domain.evaluatedAt,
    )
  }

  toPersistence(domain: MaterialSubmissionFeedback) {
    return {
      cohort: new Types.ObjectId(domain.cohort),
      evaluatedAt: domain.evaluatedAt,
      feedback: domain.feedback,
      material: new Types.ObjectId(domain.material),
      score: domain.score,
      student: new Types.ObjectId(domain.student),
      survey: domain.survey,
    }
  }
}
