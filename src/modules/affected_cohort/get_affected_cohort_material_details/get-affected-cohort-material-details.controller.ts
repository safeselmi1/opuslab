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
import { IGetAffectedCohortMaterialDetailsUseCase } from "./i-get-affected-cohort-material-details-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortMaterialDetailsController {
  constructor(
    @Inject(UseCases.getAffectedCohortMaterialDetails)
    private readonly getAffectedCohortMaterialDetailsUseCase: IGetAffectedCohortMaterialDetailsUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.materials}/:materialId/${Routes.details}`,
  )
  async getAffectedCohortMaterialDetails(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("materialId", ValidateMongoId) materialId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohortMaterialDetails =
      await this.getAffectedCohortMaterialDetailsUseCase.execute({
        cohortId,
        instructorId,
        materialId,
      })

    if (affectedCohortMaterialDetails.isLeft()) {
      const { code, message, status } = affectedCohortMaterialDetails.error
      throw new HttpException({ code, message }, status)
    }

    return { checkpoint: affectedCohortMaterialDetails.value }
  }
}
