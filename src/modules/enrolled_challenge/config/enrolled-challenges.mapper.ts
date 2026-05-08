import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { EnrolledChallenge } from "./enrolled-challenge.domain"
import { EnrolledChallengeDTO } from "./enrolled-challenge.dto"

@Injectable()
export class EnrolledChallengeMapper
  implements IMapper<EnrolledChallenge, EnrolledChallengeDTO>
{
  toDomain(raw: any): EnrolledChallenge {
    return new EnrolledChallenge(
      raw.student.toString(),
      raw.challenge.toString(),
      raw.score,
      raw.passedTime,
      raw.isCompleted,
      raw.isRated,
      new Date(raw.startedAt),
      raw.submittedAt && new Date(raw.submittedAt),
      raw.studentProjectURL,
      raw.feedbackDocumentURL,
      raw.projectType,
    )
  }

  toDTO(domain: EnrolledChallenge): EnrolledChallengeDTO {
    return new EnrolledChallenge(
      domain.student,
      domain.challenge,
      domain.score,
      domain.passedTime,
      domain.isCompleted,
      domain.isRated,
      domain.startedAt,
      domain.submittedAt,
      domain.studentProjectURL,
      domain.feedbackDocumentURL,
      domain.projectType,
    )
  }

  toPersistence(domain: EnrolledChallenge) {
    return {
      challenge: new Types.ObjectId(domain.challenge),
      feedbackDocumentURL: domain.feedbackDocumentURL,
      isCompleted: domain.isCompleted,
      isRated: domain.isRated,
      passedTime: domain.passedTime,
      projectType: domain.projectType,
      score: domain.score,
      startedAt: domain.startedAt,
      student: new Types.ObjectId(domain.student),
      studentProjectURL: domain.studentProjectURL,
      submittedAt: domain.submittedAt,
    }
  }
}
