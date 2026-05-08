import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { StatisticsSchema } from "../../../database/mongo/models/statistics"
import { StatisticsMapper } from "./config/statistics.mapper"
import { StatisticsRepo } from "./config/statistics.repo"

const statisticsModel = MongooseModule.forFeature([
  { name: Models.statistics, schema: StatisticsSchema },
])

@Module({
  exports: [
    { provide: Repos.statistics, useClass: StatisticsRepo },
    { provide: Mappers.statistics, useClass: StatisticsMapper },
  ],
  imports: [statisticsModel],
  providers: [
    { provide: Mappers.statistics, useClass: StatisticsMapper },
    { provide: Repos.statistics, useClass: StatisticsRepo },
  ],
})
export class StatisticsModule {}
