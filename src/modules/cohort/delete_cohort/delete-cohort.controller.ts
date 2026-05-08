import {
  Controller,
  Delete,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IDeleteCohortUseCase } from "./i-delete-cohort-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class DeleteCohortController {
  constructor(
    @Inject(UseCases.deleteCohort)
    private readonly deleteCohortUseCase: IDeleteCohortUseCase,
  ) {}

  @Delete(":cohortId")
  async deleteCohort(@Param("cohortId", ValidateMongoId) cohortId: string) {
    const deletedCohort = await this.deleteCohortUseCase.execute(cohortId)

    if (deletedCohort.isLeft()) {
      const { code, message, status } = deletedCohort.error
      throw new HttpException({ code, message }, status)
    }

    return deletedCohort.value
  }
}
