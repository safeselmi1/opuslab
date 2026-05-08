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
import { IGetAffectedCohortStudentMaterialSubmissionUseCase } from "./i-get-affected-cohort-student-material-submission-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortStudentMaterialSubmissionController {
  constructor(
    @Inject(UseCases.getAffectedCohortStudentMaterialSubmission)
    private readonly GetAffectedCohortStudentMaterialSubmissionUseCase: IGetAffectedCohortStudentMaterialSubmissionUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.students}/:studentId/${Routes.materials}/:materialId/${Routes.submissions}`,
  )
  async getAffectedCohortStudentMaterialSubmission(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Param("materialId", ValidateMongoId) materialId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const materialSubmission =
      await this.GetAffectedCohortStudentMaterialSubmissionUseCase.execute({
        cohortId,
        instructorId,
        materialId,
        studentId,
      })

    if (materialSubmission.isLeft()) {
      const { code, message, status } = materialSubmission.error
      throw new HttpException({ code, message }, status)
    }

    return { materialSubmission: materialSubmission.value }
  }
}
