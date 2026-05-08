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
import { IListCohortInstructorsUseCase } from "./i-list-cohort-instructors-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ListCohortInstructorsController {
  constructor(
    @Inject(UseCases.listCohortInstructors)
    private readonly getInstructorCohortsUseCase: IListCohortInstructorsUseCase,
  ) {}

  @Get(`/:cohortId/${Routes.instructors}`)
  async listByInstructor(@Param("cohortId", ValidateMongoId) cohortId: string) {
    const result = await this.getInstructorCohortsUseCase.execute(cohortId)

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }

    return { cohortInstructors: result.value }
  }
}
