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
import { IListAffectedCohortMemberActivitiesUseCase } from "./i-list-affected-cohort-member-activities-use-case"
import { ListAffectedCohortMemberActivitiesQuery } from "./list-affected-cohort-member-activities-query"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortMemberActivitiesController {
  constructor(
    @Inject(UseCases.listAffectedCohortMemberActivities)
    private readonly listAffectedCohortMemberActivitiesUseCase: IListAffectedCohortMemberActivitiesUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.students}/:studentId/${Routes.activities}`,
  )
  async listAffectedCohortMemberActivities(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Query() query: ListAffectedCohortMemberActivitiesQuery,
  ) {
    const activities =
      await this.listAffectedCohortMemberActivitiesUseCase.execute({
        ...query,
        cohortId,
        instructorId,
        studentId,
      })

    if (activities.isLeft()) {
      const { code, message, status } = activities.error
      throw new HttpException({ code, message }, status)
    }

    return { activities: activities.value }
  }
}
