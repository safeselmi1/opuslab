import { Body, Controller, Inject, Param, Put, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateCohortUseCase } from "./i-update-cohort-use-case"
import { UpdateCohortArgs } from "./update-cohort-args"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class UpdateCohortController {
  constructor(
    @Inject(UseCases.updateCohort)
    private readonly updateCohortUseCase: IUpdateCohortUseCase,
  ) {}

  @Put(":cohortId")
  async updateCohort(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body() args: UpdateCohortArgs,
  ) {
    const updatedCohort = await this.updateCohortUseCase.execute({
      cohortId,
      ...args,
    })

    if (updatedCohort.isLeft()) {
      const { code, message, status } = updatedCohort.error
      throw new HttpException({ code, message }, status)
    }

    return updatedCohort.value
  }
}
