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
import { IGetAffectedCohortMaterialUseCase } from "./i-get-affected-cohort-material-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortMaterialController {
  constructor(
    @Inject(UseCases.getAffectedCohortMaterial)
    private readonly getAffectedCohortMaterialUseCase: IGetAffectedCohortMaterialUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.materials}/:materialId`)
  async getAffectedCohortMaterial(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("materialId", ValidateMongoId) materialId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const result = await this.getAffectedCohortMaterialUseCase.execute({
      cohortId,
      instructorId,
      materialId,
    })

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }

    return { material: result.value }
  }
}
