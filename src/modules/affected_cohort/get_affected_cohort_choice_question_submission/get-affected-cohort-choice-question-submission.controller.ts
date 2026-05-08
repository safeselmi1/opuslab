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
import { IGetAffectedCohortChoiceQuestionSubmissionUseCase } from "./i-get-affected-cohort-choice-question-submission-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortChoiceQuestionSubmissionController {
  constructor(
    @Inject(UseCases.getAffectedCohortChoiceQuestionSubmission)
    private readonly getAffectedCohortChoiceQuestionSubmissionUseCase: IGetAffectedCohortChoiceQuestionSubmissionUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.students}/:studentId/${Routes.quizzes}/:quizId/${Routes.choiceQuestions}/:choiceQuestionId/${Routes.submissions}`,
  )
  async getAffectedCohortChoiceQuestionSubmission(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Param("choiceQuestionId", ValidateMongoId) choiceQuestionId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const choiceQuestionSubmission =
      await this.getAffectedCohortChoiceQuestionSubmissionUseCase.execute({
        choiceQuestionId,
        cohortId,
        instructorId,
        quizId,
        studentId,
      })

    if (choiceQuestionSubmission.isLeft()) {
      const { code, message, status } = choiceQuestionSubmission.error
      throw new HttpException({ code, message }, status)
    }

    return { completedChoiceQuestion: choiceQuestionSubmission.value }
  }
}
