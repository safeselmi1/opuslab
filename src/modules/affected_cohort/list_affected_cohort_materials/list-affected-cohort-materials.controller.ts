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
import { IListAffectedCohortMaterialsUseCase } from "./i-list-affected-cohort-materials-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortMaterialsController {
  constructor(
    @Inject(UseCases.listAffectedCohortMaterials)
    private readonly listAffectedCohortMaterialsUseCase: IListAffectedCohortMaterialsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.materials}`)
  async listAffectedCohortMaterials(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohortMaterials =
      await this.listAffectedCohortMaterialsUseCase.execute({
        cohortId,
        instructorId,
      })

    if (affectedCohortMaterials.isLeft()) {
      const { code, message, status } = affectedCohortMaterials.error
      throw new HttpException({ code, message }, status)
    }

    return { materials: affectedCohortMaterials.value }
  }
}
