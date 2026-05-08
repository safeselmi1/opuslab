import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedQuiz } from "./completed-quiz.domain"
import { CompletedQuizDTO } from "./completed-quiz.dto"

@Injectable()
export class CompletedQuizMapper
  implements IMapper<CompletedQuiz, CompletedQuizDTO>
{
  toDomain(raw: any): CompletedQuiz {
    return new CompletedQuiz(
      raw.path.toString(),
      raw.student.toString(),
      raw.quiz.toString(),
      raw.completedSubQuizzes,
      raw.isCompleted,
      raw.passedTime,
      raw.score,
      new Date(raw.startedAt),
      raw.endedAt && new Date(raw.endedAt),
    )
  }

  toDTO(domain: CompletedQuiz): CompletedQuizDTO {
    return new CompletedQuizDTO(
      domain.path,
      domain.student,
      domain.quiz,
      domain.completedSubQuizzes,
      domain.isCompleted,
      domain.passedTime,
      domain.score,
      domain.startedAt,
      domain.endedAt,
    )
  }

  toPersistence(domain: CompletedQuiz) {
    return {
      completedSubQuizzes: domain.completedSubQuizzes,
      endedAt: domain.endedAt,
      isCompleted: domain.isCompleted,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      quiz: new Types.ObjectId(domain.quiz),
      score: domain.score,
      startedAt: domain.startedAt,
      student: new Types.ObjectId(domain.student),
    }
  }
}
