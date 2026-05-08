import { ChoiceQuestion } from "./choice-question.domain"

export type GetChoiceQuestionArgs = {
  language?: string
  questionId: string
}

export interface IChoiceQuestionRepo {
  get(args: GetChoiceQuestionArgs): Promise<ChoiceQuestion | null>
  save(args: ChoiceQuestion): Promise<void>
}
