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
import { IGetChoiceQuestionUseCase } from "./i-get-choice-question-use-case"

@Controller(Routes.choiceQuestions)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class GetChoiceQuestionController {
  constructor(
    @Inject(UseCases.getChoiceQuestion)
    private readonly getChoiceQuestionUseCase: IGetChoiceQuestionUseCase,
  ) {}

  @Get(":questionId")
  async getSubQuiz(@Param("questionId", ValidateMongoId) questionId: string) {
    const subQuiz = await this.getChoiceQuestionUseCase.execute(questionId)

    if (subQuiz.isLeft()) {
      const { code, message, status } = subQuiz.error
      throw new HttpException({ code, message }, status)
    }

    return { choiceQuestion: subQuiz.value }
  }
}
