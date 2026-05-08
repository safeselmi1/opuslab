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
import { IGetAffectedCohortPathDetailsUseCase } from "./i-get-affected-cohort-path-details-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortPathDetailsController {
  constructor(
    @Inject(UseCases.getAffectedCohortPathDetails)
    private readonly getAffectedCohortPathDetailsUseCase: IGetAffectedCohortPathDetailsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.paths}/${Routes.details}`)
  async getPath(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohortPathDetails =
      await this.getAffectedCohortPathDetailsUseCase.execute({
        cohortId,
        instructorId,
      })

    if (affectedCohortPathDetails.isLeft()) {
      const { code, message, status } = affectedCohortPathDetails.error
      throw new HttpException({ code, message }, status)
    }

    return { path: affectedCohortPathDetails.value }
  }
}
