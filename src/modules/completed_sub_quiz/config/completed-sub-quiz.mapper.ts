import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedSubQuiz } from "./completed-sub-quiz.domain"
import { CompletedSubQuizDTO } from "./completed-sub-quiz.dto"

@Injectable()
export class CompletedSubQuizMapper
  implements IMapper<CompletedSubQuiz, CompletedSubQuizDTO>
{
  toDomain(raw: any): CompletedSubQuiz {
    return new CompletedSubQuiz(
      raw.path.toString(),
      raw.student.toString(),
      raw.quiz.toString(),
      raw.question.toString(),
      raw.questionType,
      raw.status,
      raw.takenHints,
      raw.passedTime,
      raw.score,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
    )
  }

  toDTO(domain: CompletedSubQuiz): CompletedSubQuizDTO {
    return new CompletedSubQuizDTO(
      domain.path,
      domain.student,
      domain.quiz,
      domain.question,
      domain.questionType,
      domain.status,
      domain.takenHints,
      domain.passedTime,
      domain.score,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: CompletedSubQuiz) {
    return {
      createdAt: domain.createdAt,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      question: new Types.ObjectId(domain.question),
      questionType: domain.questionType,
      quiz: new Types.ObjectId(domain.quiz),
      score: domain.score,
      status: domain.status,
      student: new Types.ObjectId(domain.student),
      takenHints: domain.takenHints,
      updatedAt: domain.updatedAt,
    }
  }
}
