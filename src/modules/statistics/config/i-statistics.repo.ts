import { Statistics } from "./statistics.domain"

export interface IStatisticsRepo {
  get(studentId: string): Promise<null | Statistics>
  update(statistics: Statistics): Promise<Statistics>
}
