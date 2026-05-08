import { HttpStatus } from "@nestjs/common"
import { Either } from "src/utils/either"

import { StatisticsDTO } from "../config/statistics.dto"

export type GetStatisticsResult = Either<StatsDoesNotExist, StatisticsDTO>

export interface IGetStatisticsUseCase {
  execute(studentId: string): Promise<GetStatisticsResult>
}

type StatsDoesNotExist = {
  code: "stats_not_found"
  message: string
  status: HttpStatus.NOT_FOUND
}
