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
import { IGetQuizDetailsUseCase } from "./i-get-quiz-details-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedQuizController {
  constructor(
    @Inject(UseCases.getQuizDetails)
    private readonly getCompletedQuizUseCase: IGetQuizDetailsUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId/${Routes.quizzes}/:quizId`)
  async getQuiz(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const quiz = await this.getCompletedQuizUseCase.execute({
      pathId,
      quizId,
      studentId,
    })

    if (quiz.isLeft()) {
      const { code, message, status } = quiz.error
      throw new HttpException({ code, message }, status)
    }

    return { quiz: quiz.value }
  }
}
