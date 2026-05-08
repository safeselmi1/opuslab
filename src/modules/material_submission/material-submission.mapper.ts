import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { MaterialSubmission } from "./material-submission.domain"
import { MaterialSubmissionDTO } from "./material-submission.dto"

@Injectable()
export class MaterialSubmissionMapper
  implements IMapper<MaterialSubmission, MaterialSubmissionDTO>
{
  toDomain(raw: any): MaterialSubmission {
    return new MaterialSubmission(
      raw.cohort.toString(),
      raw.material.toString(),
      raw.student.toString(),
      raw.submission,
      raw.status,
      new Date(raw.submittedAt),
    )
  }

  toDTO(domain: MaterialSubmission): MaterialSubmissionDTO {
    return new MaterialSubmissionDTO(
      domain.cohort,
      domain.material,
      domain.student,
      domain.submission,
      domain.status,
      domain.submittedAt,
    )
  }

  toPersistence(domain: MaterialSubmission) {
    return {
      cohort: new Types.ObjectId(domain.cohort),
      material: new Types.ObjectId(domain.material),
      status: domain.status,
      student: new Types.ObjectId(domain.student),
      submission: domain.submission,
      submittedAt: domain.submittedAt,
    }
  }
}
