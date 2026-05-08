import { Controller, Get, Inject, Param, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetQuizUseCase } from "./i-get-quiz-use-case"

@Controller(Routes.quizzes)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class GetQuizController {
  constructor(
    @Inject(UseCases.getQuiz)
    private readonly getQuizUseCase: IGetQuizUseCase,
  ) {}

  @Get(":quizId")
  async createQuiz(@Param("quizId", ValidateMongoId) quizId: string) {
    const quiz = await this.getQuizUseCase.execute(quizId)

    if (quiz.isLeft()) {
      const { code, message, status } = quiz.error
      throw new HttpException({ code, message }, status)
    }

    return { quiz: quiz.value }
  }
}
