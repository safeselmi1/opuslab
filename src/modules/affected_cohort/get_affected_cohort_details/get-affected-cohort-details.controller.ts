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
import { IGetAffectedCohortDetailsUseCase } from "./i-get-affected-cohort-details-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortDetailsController {
  constructor(
    @Inject(UseCases.getAffectedCohortDetails)
    private readonly getAffectedCohortDetailsUseCase: IGetAffectedCohortDetailsUseCase,
  ) {}

  @Get(`/${Routes.cohorts}/:cohortId/${Routes.details}`)
  async getAffectedCohortDetails(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const cohort = await this.getAffectedCohortDetailsUseCase.execute({
      cohortId,
      instructorId,
    })

    if (cohort.isLeft()) {
      const { code, message, status } = cohort.error
      throw new HttpException({ code, message }, status)
    }

    return { cohort: cohort.value }
  }
}
