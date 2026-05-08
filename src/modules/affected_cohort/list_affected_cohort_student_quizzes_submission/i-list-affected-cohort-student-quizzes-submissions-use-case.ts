import { Either } from "../../../utils/either"
import {
  CohortMemberNotFound,
  CohortNotFound,
  NotCohortInstructor,
} from "../../../utils/types"
import { CompletedQuizDTO } from "../../completed_quiz/config/completed-quiz.dto"

export interface IListAffectedCohortStudentQuizzesSubmissionsUseCase {
  execute(
    args: ListAffectedCohortStudentQuizzesSubmissionsArgs,
  ): Promise<ListAffectedCohortStudentQuizzesSubmissionsResult>
}

export type ListAffectedCohortStudentQuizzesSubmissionsArgs = {
  cohortId: string
  instructorId: string
  studentId: string
}

export type ListAffectedCohortStudentQuizzesSubmissionsResult = Either<
  CohortMemberNotFound | CohortNotFound | NotCohortInstructor,
  Array<CompletedQuizDTO>
>
