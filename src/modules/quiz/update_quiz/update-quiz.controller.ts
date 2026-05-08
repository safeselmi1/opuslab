import { Body, Controller, Inject, Param, Put, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdateQuizUseCase } from "./i-update-quiz-use-case"
import { UpdateQuizArgs } from "./update-quiz-args"

@Controller(Routes.quizzes)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdateQuizController {
  constructor(
    @Inject(UseCases.updateQuiz)
    private readonly updateQuizUseCase: IUpdateQuizUseCase,
  ) {}

  @Put(":quizId")
  async createQuiz(
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body() args: UpdateQuizArgs,
  ) {
    const updatedQuiz = await this.updateQuizUseCase.execute({
      ...args,
      quizId,
    })

    if (updatedQuiz.isLeft()) {
      const { code, message, status } = updatedQuiz.error
      throw new HttpException({ code, message }, status)
    }

    return updatedQuiz.value
  }
}
