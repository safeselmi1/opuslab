import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedSkill } from "./completed-skill.domain"
import { CompletedSkillDTO } from "./completed-skill.dto"

@Injectable()
export class CompletedSkillMapper
  implements IMapper<CompletedSkill, CompletedSkillDTO>
{
  toDomain(raw: any): CompletedSkill {
    return new CompletedSkill(
      raw.path.toString(),
      raw.student.toString(),
      raw.skill.toString(),
      raw.isCompleted,
      raw.passedTime,
      raw.score,
      new Date(raw.startedAt),
      raw.endedAt && new Date(raw.endedAt),
    )
  }

  toDTO(domain: CompletedSkill): CompletedSkillDTO {
    return new CompletedSkillDTO(
      domain.path,
      domain.student,
      domain.skill,
      domain.isCompleted,
      domain.passedTime,
      domain.score,
      domain.startedAt,
      domain.endedAt,
    )
  }

  toPersistence(domain: CompletedSkill) {
    return {
      endedAt: domain.endedAt,
      isCompleted: domain.isCompleted,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      score: domain.score,
      skill: new Types.ObjectId(domain.skill),
      startedAt: domain.startedAt,
      student: new Types.ObjectId(domain.student),
    }
  }
}
