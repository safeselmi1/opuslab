import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { CompletedChoiceQuestion } from "./completed-choice-question.domain"
import { CompletedChoiceQuestionDTO } from "./completed-choice-question.dto"

@Injectable()
export class CompletedChoiceQuestionMapper
  implements IMapper<CompletedChoiceQuestion, CompletedChoiceQuestionDTO>
{
  toDomain(raw: any): CompletedChoiceQuestion {
    return new CompletedChoiceQuestion(
      raw.path.toString(),
      raw.student.toString(),
      raw.quiz.toString(),
      raw.choiceQuestion.toString(),
      raw.studentAnswer,
      raw.status,
      raw.takenHints,
      raw.passedTime,
      raw.score,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
    )
  }

  toDTO(domain: CompletedChoiceQuestion): CompletedChoiceQuestionDTO {
    return new CompletedChoiceQuestionDTO(
      domain.path,
      domain.student,
      domain.quiz,
      domain.choiceQuestion,
      domain.studentAnswer,
      domain.status,
      domain.takenHints,
      domain.passedTime,
      domain.score,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: CompletedChoiceQuestion) {
    return {
      choiceQuestion: new Types.ObjectId(domain.choiceQuestion),
      createdAt: domain.createdAt,
      passedTime: domain.passedTime,
      path: new Types.ObjectId(domain.path),
      quiz: new Types.ObjectId(domain.quiz),
      score: domain.score,
      status: domain.status,
      student: new Types.ObjectId(domain.student),
      studentAnswer: domain.studentAnswer,
      takenHints: domain.takenHints,
      updatedAt: domain.updatedAt,
    }
  }
}
