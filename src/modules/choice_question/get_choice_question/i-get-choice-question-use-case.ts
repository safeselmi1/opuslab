import { Either } from "../../../utils/either"
import { SubQuizNotFound } from "../../../utils/types"
import { ChoiceQuestionDTO } from "../config/choice-question.dto"

export type GetChoiceQuestionResult = Either<SubQuizNotFound, ChoiceQuestionDTO>

export interface IGetChoiceQuestionUseCase {
  execute(questionId: string): Promise<GetChoiceQuestionResult>
}
