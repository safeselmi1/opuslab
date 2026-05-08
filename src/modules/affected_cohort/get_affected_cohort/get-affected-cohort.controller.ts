import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetAffectedCohortUseCase } from "./i-get-affected-cohort-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortController {
  constructor(
    @Inject(UseCases.getAffectedCohort)
    private readonly getAffectedCohortUseCase: IGetAffectedCohortUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId`)
  async getAffectedCohort(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohort = await this.getAffectedCohortUseCase.execute({
      cohortId,
      instructorId,
    })

    if (affectedCohort.isLeft()) {
      const { code, message, status } = affectedCohort.error
      throw new HttpException({ code, message }, status)
    }

    return { affectedCohort: affectedCohort.value }
  }
}
