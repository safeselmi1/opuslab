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
import { IGetCompletedChoiceQuestionUseCase } from "./i-get-completed-choice-question-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetCompletedChoiceQuestionController {
  constructor(
    @Inject(UseCases.getCompletedChoiceQuestion)
    private readonly getCompletedChoiceQuestionUseCase: IGetCompletedChoiceQuestionUseCase,
  ) {}

  @Get(
    `${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.choiceQuestions}/:questionId/${Routes.completed}`,
  )
  async completeChoiceQuestions(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Param("questionId", ValidateMongoId) questionId: string,
  ) {
    const completedChoiceQuestion =
      await this.getCompletedChoiceQuestionUseCase.execute({
        pathId,
        questionId,
        quizId,
        studentId,
      })

    if (completedChoiceQuestion.isLeft()) {
      const { code, message, status } = completedChoiceQuestion.error
      throw new HttpException({ code, message }, status)
    }

    return {
      completedChoiceQuestion: completedChoiceQuestion.value,
    }
  }
}
