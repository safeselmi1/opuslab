import { Controller, Inject, Param, Patch, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IToggleCohortStatusUseCase } from "./i-toggle-cohort-status-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ToggleCohortStatusController {
  constructor(
    @Inject(UseCases.toggleCohortStatus)
    private readonly toggleCohortStatusUseCase: IToggleCohortStatusUseCase,
  ) {}

  @Patch(`:cohortId/${Routes.status}`)
  async toggle(@Param("cohortId", ValidateMongoId) cohortId: string) {
    const toggledCohortStatus =
      await this.toggleCohortStatusUseCase.execute(cohortId)

    if (toggledCohortStatus.isLeft()) {
      const { code, message, status } = toggledCohortStatus.error
      throw new HttpException({ code, message }, status)
    }

    return toggledCohortStatus.value
  }
}
