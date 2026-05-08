import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { StatisticsDocument } from "../../../../database/mongo/models/statistics"
import { formatPersistence } from "../../../utils/format-persistence"
import { IStatisticsRepo } from "./i-statistics.repo"
import { Statistics } from "./statistics.domain"
import { StatisticsDTO } from "./statistics.dto"

@Injectable()
export class StatisticsRepo implements IStatisticsRepo {
  constructor(
    @Inject(Mappers.statistics)
    private readonly statisticsMapper: IMapper<Statistics, StatisticsDTO>,
    @InjectModel(Models.statistics)
    private readonly statisticsModel: Model<StatisticsDocument>,
  ) {}

  async get(studentId: string): Promise<null | Statistics> {
    const existingStatistics = await this.statisticsModel.findOne({
      student: new Types.ObjectId(studentId),
    })

    return existingStatistics
      ? this.statisticsMapper.toDomain(existingStatistics)
      : null
  }

  async update(statistics: Statistics): Promise<Statistics> {
    const savedStatistics = await this.statisticsModel.findOneAndUpdate(
      { student: new Types.ObjectId(statistics.student) },
      formatPersistence(this.statisticsMapper.toPersistence(statistics)),
      { new: true, upsert: true },
    )

    return this.statisticsMapper.toDomain(savedStatistics)
  }
}
