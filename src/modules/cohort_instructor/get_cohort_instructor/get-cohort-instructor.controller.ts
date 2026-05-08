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
import { IGetCohortInstructorUseCase } from "./i-get-cohort-instructor-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class GetCohortInstructorController {
  constructor(
    @Inject(UseCases.getCohortInstructor)
    private readonly getCohortInstructorUseCase: IGetCohortInstructorUseCase,
  ) {}

  @Get(`:cohortId/${Routes.instructors}/:instructorId`)
  async getCohortInstructor(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("instructorId", ValidateMongoId) instructorId: string,
  ) {
    const cohortInstructor = await this.getCohortInstructorUseCase.execute({
      cohortId,
      instructorId,
    })

    if (cohortInstructor.isLeft()) {
      const { code, message, status } = cohortInstructor.error
      throw new HttpException({ code, message }, status)
    }

    return { cohortInstructor: cohortInstructor.value }
  }
}
