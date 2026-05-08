import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Statistics } from "./statistics.domain"
import { StatisticsDTO } from "./statistics.dto"

@Injectable()
export class StatisticsMapper implements IMapper<Statistics, StatisticsDTO> {
  toDomain(raw: any): Statistics {
    return new Statistics(raw.student.toString(), raw.score)
  }

  toDTO(domain: Statistics): StatisticsDTO {
    return new StatisticsDTO(domain.student, domain.score)
  }

  toPersistence(domain: Statistics) {
    return {
      score: domain.score,
      student: new Types.ObjectId(domain.student),
    }
  }
}
