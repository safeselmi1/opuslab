import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  UseGuards,
} from "@nestjs/common"
import { ConfirmedGuard } from "src/common/confirmed.guard"
import { RoleGuard } from "src/common/role.guard"
import { Role, Routes, UseCases } from "src/utils/constants"

import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { IGetStatisticsUseCase } from "./i-get-statistics-use-case"

@Controller(Routes.students)
@UseGuards(new ConfirmedGuard())
export class GetStatisticsController {
  constructor(
    @Inject(UseCases.getStatistics)
    private statisticsService: IGetStatisticsUseCase,
  ) {}

  @Get(Routes.statistics)
  @UseGuards(RoleGuard(Role.student))
  async getStudentStatistics(
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const statistics = await this.statisticsService.execute(studentId)

    if (statistics.isLeft()) {
      const { code, message, status } = statistics.error
      throw new HttpException({ code, message }, status)
    }

    return { statistics: statistics.value }
  }
}
