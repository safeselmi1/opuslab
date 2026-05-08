import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedSuperSkill } from "./completed-super-skill.domain"
import { CompletedSuperSkillDTO } from "./completed-super-skill.dto"

@Injectable()
export class CompletedSuperSkillMapper
  implements IMapper<CompletedSuperSkill, CompletedSuperSkillDTO>
{
  toDomain(raw: any): CompletedSuperSkill {
    return new CompletedSuperSkill(
      raw.path.toString(),
      raw.student.toString(),
      raw.superSkill.toString(),
      raw.isCompleted,
      raw.passedTime,
      raw.score,
      new Date(raw.startedAt),
      raw.endedAt && new Date(raw.endedAt),
    )
  }

  toDTO(domain: CompletedSuperSkill): CompletedSuperSkillDTO {
    return new CompletedSuperSkillDTO(
      domain.path,
      domain.student,
      domain.superSkill,
      domain.isCompleted,
      domain.passedTime,
      domain.score,
      domain.startedAt,
      domain.endedAt,
    )
  }

  toPersistence(domain: CompletedSuperSkill) {
    return {
      endedAt: domain.endedAt,
      isCompleted: domain.isCompleted,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      score: domain.score,
      startedAt: domain.startedAt,
      student: new Types.ObjectId(domain.student),
      superSkill: new Types.ObjectId(domain.superSkill),
    }
  }
}
