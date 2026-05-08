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
import { IListAffectedCohortMaterialsSubmissionsUseCase } from "./i-list-affected-cohort-materials-submissions-use-case"
import { ListAffectedCohortMaterialsSubmissionsQuery } from "./list-affected-cohort-materials-submissions-query"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortMaterialsSubmissionsController {
  constructor(
    @Inject(UseCases.listAffectedCohortMaterialsSubmissions)
    private readonly listAffectedCohortMaterialsSubmissionsUseCase: IListAffectedCohortMaterialsSubmissionsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.materials}/${Routes.submissions}`)
  async listAffectedCohortMaterialsSubmissions(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Query() query: ListAffectedCohortMaterialsSubmissionsQuery,
  ) {
    const materialsSubmissions =
      await this.listAffectedCohortMaterialsSubmissionsUseCase.execute({
        cohortId,
        instructorId,
        ...query,
      })

    if (materialsSubmissions.isLeft()) {
      const { code, message, status } = materialsSubmissions.error
      throw new HttpException({ code, message }, status)
    }

    return { materialsSubmissions: materialsSubmissions.value }
  }
}
