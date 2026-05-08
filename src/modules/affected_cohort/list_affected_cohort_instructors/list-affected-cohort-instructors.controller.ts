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
import { IListAffectedCohortInstructorsUseCase } from "./i-list-affected-cohort-instructors-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortInstructorsController {
  constructor(
    @Inject(UseCases.listAffectedCohortInstructors)
    private readonly listAffectedCohortInstructorsUseCase: IListAffectedCohortInstructorsUseCase,
  ) {}

  @Get(`${Routes.cohorts}/:cohortId/${Routes.instructors}`)
  async listAffectedCohortInstructors(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const cohortInstructors =
      await this.listAffectedCohortInstructorsUseCase.execute({
        cohortId,
        instructorId,
      })

    if (cohortInstructors.isLeft()) {
      const { code, message, status } = cohortInstructors.error
      throw new HttpException({ code, message }, status)
    }

    return { cohortInstructors: cohortInstructors.value }
  }
}
