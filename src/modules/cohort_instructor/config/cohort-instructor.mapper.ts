import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { CohortInstructor } from "./cohort-instructor.domain"
import { CohortInstructorDTO } from "./cohort-instructor.dto"

@Injectable()
export class CohortInstructorMapper
  implements IMapper<CohortInstructor, CohortInstructorDTO>
{
  toDomain(raw: any): CohortInstructor {
    return new CohortInstructor(
      raw.cohort.toString(),
      raw.instructor.toString(),
      new Date(raw.affectedAt),
      raw.expelledAt && new Date(raw.expelledAt),
    )
  }

  toDTO(domain: CohortInstructor): CohortInstructorDTO {
    return new CohortInstructorDTO(
      domain.cohort,
      domain.instructor,
      domain.affectedAt,
    )
  }

  toPersistence(domain: CohortInstructor) {
    return {
      affectedAt: domain.affectedAt,
      cohort: new Types.ObjectId(domain.cohort),
      expelledAt: domain.expelledAt,
      instructor: new Types.ObjectId(domain.instructor),
    }
  }
}
