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
import { IGetAffectedCohortQuizChoiceQuestionUseCase } from "./i-get-affected-cohort-quiz-choice-question-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortQuizChoiceQuestionController {
  constructor(
    @Inject(UseCases.getAffectedCohortQuizChoiceQuestion)
    private readonly getAffectedCohortQuizChoiceQuestionUseCase: IGetAffectedCohortQuizChoiceQuestionUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.quizzes}/:quizId/${Routes.choiceQuestions}/:choiceQuestionId`,
  )
  async getAffectedCohortQuizChoiceQuestion(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Param("choiceQuestionId", ValidateMongoId) choiceQuestionId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohortQuiz =
      await this.getAffectedCohortQuizChoiceQuestionUseCase.execute({
        choiceQuestionId,
        cohortId,
        instructorId,
        quizId,
      })

    if (affectedCohortQuiz.isLeft()) {
      const { code, message, status } = affectedCohortQuiz.error
      throw new HttpException({ code, message }, status)
    }

    return { choiceQuestion: affectedCohortQuiz.value }
  }
}
