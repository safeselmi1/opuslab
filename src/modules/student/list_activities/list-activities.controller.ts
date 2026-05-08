import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Query,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListActivitiesUseCase } from "./i-list-activities-use-case"
import { ListActivitiesQuery } from "./list-activities-query"

@Controller(Routes.activities)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListActivitiesController {
  constructor(
    @Inject(UseCases.listActivities)
    private readonly listActivitiesUseCase: IListActivitiesUseCase,
  ) {}

  @Get()
  async listActivities(
    @Query() query: ListActivitiesQuery,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const activities = await this.listActivitiesUseCase.execute({
      ...query,
      studentId,
    })

    if (activities.isLeft()) {
      const { code, message, status } = activities.error
      throw new HttpException({ code, message }, status)
    }

    return { activities: activities.value }
  }
}
