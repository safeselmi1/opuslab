import { Inject, Injectable } from "@nestjs/common"
import { HttpStatus } from "@nestjs/common/enums"
import { IMapper } from "src/common/mapper"
import { Translator } from "src/modules/translator/translator.service"
import { Mappers, Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { IStatisticsRepo } from "../config/i-statistics.repo"
import { Statistics } from "../config/statistics.domain"
import { StatisticsDTO } from "../config/statistics.dto"
import {
  GetStatisticsResult,
  IGetStatisticsUseCase,
} from "./i-get-statistics-use-case"

@Injectable()
export class GetStatisticsUseCase implements IGetStatisticsUseCase {
  constructor(
    @Inject(Mappers.statistics)
    private readonly statisticsMapper: IMapper<Statistics, StatisticsDTO>,
    @Inject(Repos.statistics) private readonly statisticsRepo: IStatisticsRepo,
    private readonly translator: Translator,
  ) {}

  async execute(studentId: string): Promise<GetStatisticsResult> {
    const existingStatistics = await this.statisticsRepo.get(studentId)
    if (!existingStatistics)
      return Left.create({
        code: "stats_not_found" as const,
        message: await this.translator.t("common.errors.stats_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedStatistics = this.statisticsMapper.toDTO(existingStatistics)
    return Right.create(mappedStatistics)
  }
}
