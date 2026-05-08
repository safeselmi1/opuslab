import {
  Controller,
  HttpException,
  Inject,
  Param,
  Patch,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IExpelCohortInstructorUseCase } from "./i-expel-cohort-instructor-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class ExpelCohortInstructorController {
  constructor(
    @Inject(UseCases.expelCohortInstructor)
    private readonly expelCohortInstructorUseCase: IExpelCohortInstructorUseCase,
  ) {}

  @Patch(`:cohortId/${Routes.instructors}/:instructorId`)
  async expelCohortInstructor(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("instructorId", ValidateMongoId) instructorId: string,
  ) {
    const result = await this.expelCohortInstructorUseCase.execute({
      cohortId,
      instructorId,
    })

    if (result.isLeft()) {
      const { code, message, status } = result.error
      throw new HttpException({ code, message }, status)
    }

    return result.value
  }
}
