import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { ISubmitMaterialFeedbackUseCase } from "./i-submit-material-feedback-use-case"
import { SubmitMaterialFeedbackArgs } from "./submit-material-feedback-args"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class SubmitMaterialFeedbackController {
  constructor(
    @Inject(UseCases.submitMaterialFeedback)
    private readonly submitMaterialFeedbackUseCase: ISubmitMaterialFeedbackUseCase,
  ) {}

  @Post(
    `${Routes.cohorts}/:cohortId/${Routes.students}/:studentId/${Routes.materials}/:materialId/${Routes.submissions}/${Routes.feedback}`,
  )
  async submitMaterialFeedback(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Param("materialId", ValidateMongoId) materialId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
    @Body() args: SubmitMaterialFeedbackArgs,
  ) {
    const submittedMaterialFeedback =
      await this.submitMaterialFeedbackUseCase.execute({
        cohortId,
        instructorId,
        materialId,
        studentId,
        ...args,
      })

    if (submittedMaterialFeedback.isLeft()) {
      const { code, message, status } = submittedMaterialFeedback.error
      throw new HttpException({ code, message }, status)
    }

    return submittedMaterialFeedback.value
  }
}
