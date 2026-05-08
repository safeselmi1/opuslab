import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { CohortMember } from "./cohort-member.domain"
import { CohortMemberDTO } from "./cohort-member.dto"

@Injectable()
export class CohortMemberMapper
  implements IMapper<CohortMember, CohortMemberDTO>
{
  toDomain(raw: any): CohortMember {
    return new CohortMember(
      raw.cohort.toString(),
      raw.student.toString(),
      new Date(raw.joinedAt),
      raw.expelledAt && new Date(raw.expelledAt),
    )
  }

  toDTO(domain: CohortMember): CohortMemberDTO {
    return new CohortMemberDTO(domain.cohort, domain.student, domain.joinedAt)
  }

  toPersistence(domain: CohortMember) {
    return {
      cohort: new Types.ObjectId(domain.cohort),
      expelledAt: domain.expelledAt,
      joinedAt: domain.joinedAt,
      student: new Types.ObjectId(domain.student),
    }
  }
}
