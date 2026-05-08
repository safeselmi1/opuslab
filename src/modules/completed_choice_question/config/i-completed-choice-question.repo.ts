import { CompletedChoiceQuestion } from "./completed-choice-question.domain"

export type GetCompletedChoiceQuestionArgs = {
  pathId: string
  questionId: string
  quizId: string
  studentId: string
}

export interface ICompletedChoiceQuestionRepo {
  get(
    args: GetCompletedChoiceQuestionArgs,
  ): Promise<CompletedChoiceQuestion | null>
  save(args: CompletedChoiceQuestion): Promise<void>
}
