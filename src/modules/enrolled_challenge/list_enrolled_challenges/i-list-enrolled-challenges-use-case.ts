import { Either } from "../../../utils/either"
import { EnrolledChallengeDTO } from "../config/enrolled-challenge.dto"

export interface IListEnrolledChallengesUseCase {
  execute(studentId: string): Promise<ListEnrolledChallengesResult>
}

export type ListEnrolledChallengesResult = Either<
  never,
  Array<EnrolledChallengeDTO>
>
