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
import { IListAffectedCohortPathItemsUseCase } from "./i-list-affected-cohort-path-items-use-case"
import { ListAffectedCohortPathItemsQuery } from "./list-affected-cohort-path-items-query"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortPathItemsController {
  constructor(
    @Inject(UseCases.listAffectedCohortPathItems)
    private readonly listAffectedCohortPathItemsUseCase: IListAffectedCohortPathItemsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.paths}/${Routes.pathItems}`)
  async listPathItems(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Query() query: ListAffectedCohortPathItemsQuery,
  ) {
    const affectedCohortPathItems =
      await this.listAffectedCohortPathItemsUseCase.execute({
        ...query,
        cohortId,
        instructorId,
      })

    if (affectedCohortPathItems.isLeft()) {
      const { code, message, status } = affectedCohortPathItems.error
      throw new HttpException({ code, message }, status)
    }

    return { pathItems: affectedCohortPathItems.value }
  }
}
