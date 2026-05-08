import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListEnrolledPathActivitiesUseCase } from "./i-list-enrolled-path-activities-use-case"
import { ListEnrolledPathActivitiesQuery } from "./list-enrolled-path-activities-query"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListEnrolledPathActivitiesController {
  constructor(
    @Inject(UseCases.listEnrolledPathActivities)
    private readonly listEnrolledPathsUseCase: IListEnrolledPathActivitiesUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.enrolled}/${Routes.activities}`)
  async listEnrolledPath(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Query() query: ListEnrolledPathActivitiesQuery,
  ) {
    const activities = await this.listEnrolledPathsUseCase.execute({
      ...query,
      pathId,
      studentId,
    })

    if (activities.isLeft()) {
      const { code, message, status } = activities.error
      throw new HttpException({ code, message }, status)
    }

    return { activities: activities.value }
  }
}
