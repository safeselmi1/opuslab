import {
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
import { IGetCohortUseCase } from "./i-get-cohort-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class GetCohortController {
  constructor(
    @Inject(UseCases.getCohort)
    private readonly getCohortDetailsUseCase: IGetCohortUseCase,
  ) {}

  @Get(":cohortId")
  async getCohort(@Param("cohortId", ValidateMongoId) cohortId: string) {
    const cohort = await this.getCohortDetailsUseCase.execute(cohortId)

    if (cohort.isLeft()) {
      const { code, message, status } = cohort.error
      throw new HttpException({ code, message }, status)
    }

    return { cohort: cohort.value }
  }
}
