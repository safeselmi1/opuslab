import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Cohort } from "./cohort.domain"
import { CohortDTO } from "./cohort.dto"

@Injectable()
export class CohortMapper implements IMapper<Cohort, CohortDTO> {
  toDomain(raw: any): Cohort {
    return new Cohort(
      raw._id.toString(),
      raw.path.toString(),
      raw.name,
      raw.status,
      raw.studentsCount,
      raw.instructorsCount,
      new Date(raw.startDate),
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
      raw.endDate && new Date(raw.endDate),
    )
  }

  toDTO(domain: Cohort): CohortDTO {
    return new CohortDTO(
      domain.cohortId,
      domain.path,
      domain.name,
      domain.status,
      domain.studentsCount,
      domain.instructorsCount,
      domain.startDate,
      domain.createdAt,
      domain.updatedAt,
      domain.endDate,
    )
  }

  toPersistence(domain: Cohort) {
    return {
      _id: new Types.ObjectId(domain.cohortId),
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      endDate: domain.endDate,
      instructorsCount: domain.instructorsCount,
      name: domain.name,
      path: new Types.ObjectId(domain.path),
      startDate: domain.startDate,
      status: domain.status,
      studentsCount: domain.studentsCount,
      updatedAt: domain.updatedAt,
    }
  }
}
