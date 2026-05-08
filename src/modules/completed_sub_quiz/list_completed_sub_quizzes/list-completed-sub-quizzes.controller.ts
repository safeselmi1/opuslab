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
import { IListCompletedSubQuizzesUseCase } from "./i-list-completed-sub-quizzes-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListCompletedSubQuizzesController {
  constructor(
    @Inject(UseCases.listCompletedSubQuizzes)
    private readonly listCompletedSubQuizzesUseCase: IListCompletedSubQuizzesUseCase,
  ) {}

  @Get(
    `${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.subQuizzes}/${Routes.completed}`,
  )
  async listCompletedSubQuizzes(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const completedSubQuizzes =
      await this.listCompletedSubQuizzesUseCase.execute({
        pathId,
        quizId,
        studentId,
      })

    if (completedSubQuizzes.isLeft()) {
      const { code, message, status } = completedSubQuizzes.error
      throw new HttpException({ code, message }, status)
    }

    return { completedSubQuizzes: completedSubQuizzes.value }
  }
}
