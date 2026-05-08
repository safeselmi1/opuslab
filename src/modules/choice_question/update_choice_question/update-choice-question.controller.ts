import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Put,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateChoiceQuestionUseCase } from "./i-update-choice-question-use-case"
import { UpdateSubQuizArgs } from "./update-sub-quiz-args"

@Controller(Routes.choiceQuestions)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateChoiceQuestionController {
  constructor(
    @Inject(UseCases.updateChoiceQuestion)
    private readonly updateChoiceQuestionUseCase: IUpdateChoiceQuestionUseCase,
  ) {}

  @Put(":questionId")
  async updateSubQuiz(
    @Body() args: UpdateSubQuizArgs,
    @Param("questionId", ValidateMongoId) questionId: string,
  ) {
    const updatedSubQuiz = await this.updateChoiceQuestionUseCase.execute({
      ...args,
      questionId,
    })

    if (updatedSubQuiz.isLeft()) {
      const { code, message, status } = updatedSubQuiz.error
      throw new HttpException({ code, message }, status)
    }

    return updatedSubQuiz.value
  }
}
