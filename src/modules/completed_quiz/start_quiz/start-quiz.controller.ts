import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IStartQuizUseCase } from "./i-start-quiz-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class StartQuizController {
  constructor(
    @Inject(UseCases.startQuiz)
    private readonly startQuizUseCase: IStartQuizUseCase,
  ) {}

  @Post(`${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.completed}`)
  async completeQuiz(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const completedNode = await this.startQuizUseCase.execute({
      pathId,
      quizId,
      studentId,
    })

    if (completedNode.isLeft()) {
      const { code, message, status } = completedNode.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(completedNode.value)
  }
}
