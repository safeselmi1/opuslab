import { Cohort } from "./cohort.domain"

export interface ICohortRepo {
  getById(cohortId: string): Promise<Cohort | null>
  list(args?: ListCohortArgs): Promise<Array<Cohort>>
  save(args: Cohort): Promise<void>
}

export type ListCohortArgs = {
  endDate?: Date
  instructorId?: string
  pathId?: string
  query?: string
  startDate?: Date
  status?: string
  studentId?: string
}
