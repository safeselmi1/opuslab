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
import { IGetAffectedCohortMaterialSubmissionFeedbackUseCase } from "./i-get-affected-cohort-material-submission-feedback-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortMaterialSubmissionFeedbackController {
  constructor(
    @Inject(UseCases.getAffectedCohortMaterialSubmissionFeedback)
    private readonly getAffectedCohortMaterialSubmissionFeedbackUseCase: IGetAffectedCohortMaterialSubmissionFeedbackUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.students}/:studentId/${Routes.materials}/:materialId/${Routes.submissions}/${Routes.feedback}`,
  )
  async getAffectedCohortMaterialSubmissionFeedback(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Param("materialId", ValidateMongoId) materialId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const materialSubmissionFeedback =
      await this.getAffectedCohortMaterialSubmissionFeedbackUseCase.execute({
        cohortId,
        instructorId,
        materialId,
        studentId,
      })

    if (materialSubmissionFeedback.isLeft()) {
      const { code, message, status } = materialSubmissionFeedback.error
      throw new HttpException({ code, message }, status)
    }

    return { materialSubmissionFeedback: materialSubmissionFeedback.value }
  }
}
