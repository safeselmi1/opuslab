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
import { IGetChoiceQuestionDetailsUseCase } from "./i-get-choice-question-details-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetChoiceQuestionDetailsController {
  constructor(
    @Inject(UseCases.getChoiceQuestionDetails)
    private readonly getChoiceQuestionDetailsUseCase: IGetChoiceQuestionDetailsUseCase,
  ) {}

  @Get(
    `${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.choiceQuestions}/:questionId`,
  )
  async getChoiceQuestionDetails(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Param("questionId", ValidateMongoId) questionId: string,
  ) {
    const choiceQuestion = await this.getChoiceQuestionDetailsUseCase.execute({
      pathId,
      questionId,
      quizId,
      studentId,
    })

    if (choiceQuestion.isLeft()) {
      const { code, message, status } = choiceQuestion.error
      throw new HttpException({ code, message }, status)
    }

    return { choiceQuestion: choiceQuestion.value }
  }
}
