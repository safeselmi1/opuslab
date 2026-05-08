import { CompletedQuiz } from "./completed-quiz.domain"

export type GetCompletedQuizArgs = {
  pathId: string
  quizId: string
  studentId: string
}

export interface ICompletedQuizRepo {
  get(args: GetCompletedQuizArgs): Promise<CompletedQuiz | null>
  list(args: ListCompletedQuizArgs): Promise<Array<CompletedQuiz>>
  save(args: CompletedQuiz): Promise<void>
}

export type ListCompletedQuizArgs = {
  pathId: string
  studentId: string
}
