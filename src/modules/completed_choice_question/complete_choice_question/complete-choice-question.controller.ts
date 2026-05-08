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
import { CompleteChoiceQuestionArgs } from "./complete-choice-question-args"
import { ICompleteChoiceQuestionUseCase } from "./i-complete-choice-question-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompleteChoiceQuestionController {
  constructor(
    @Inject(UseCases.completeChoiceQuestion)
    private readonly completeChoiceQuestionUseCase: ICompleteChoiceQuestionUseCase,
  ) {}

  @Post(
    `${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.choiceQuestions}/:questionId/${Routes.completed}`,
  )
  async completeChoiceQuestions(
    @Body() args: CompleteChoiceQuestionArgs,
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Param("questionId", ValidateMongoId) questionId: string,
  ) {
    const completedChoiceQuestion =
      await this.completeChoiceQuestionUseCase.execute({
        ...args,
        pathId,
        questionId,
        quizId,
        studentId,
      })

    if (completedChoiceQuestion.isLeft()) {
      const { code, message, status } = completedChoiceQuestion.error
      throw new HttpException({ code, message }, status)
    }

    return completedChoiceQuestion.value
  }
}
