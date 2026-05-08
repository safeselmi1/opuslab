import { EnrolledChallenge } from "./enrolled-challenge.domain"

export type GetEnrolledChallengeArgs = {
  challengeId: string
  studentId: string
}

export interface IEnrolledChallengeRepo {
  get(args: GetEnrolledChallengeArgs): Promise<EnrolledChallenge | null>
  listByChallengeId(challengeId: string): Promise<Array<EnrolledChallenge>>
  listByStudentId(studentId: string): Promise<Array<EnrolledChallenge>>
  save(args: EnrolledChallenge): Promise<void>
}
