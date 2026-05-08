import { CohortInstructor } from "./cohort-instructor.domain"

export type GetCohortInstructorArgs = {
  cohortId: string
  instructorId: string
}

export interface ICohortInstructorRepo {
  get(args: GetCohortInstructorArgs): Promise<CohortInstructor | null>
  listByCohortId(cohortId: string): Promise<Array<CohortInstructor>>
  listByInstructorId(instructorId: string): Promise<Array<CohortInstructor>>
  save(args: CohortInstructor): Promise<void>
}
