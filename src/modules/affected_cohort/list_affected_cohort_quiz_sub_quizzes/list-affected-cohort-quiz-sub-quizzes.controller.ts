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
import { IListAffectedCohortQuizSubQuizzesUseCase } from "./i-list-affected-cohort-quiz-sub-quizzes-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortQuizSubQuizzesController {
  constructor(
    @Inject(UseCases.listAffectedCohortQuizSubQuizzes)
    private readonly listAffectedCohortQuizSubQuizzesUseCase: IListAffectedCohortQuizSubQuizzesUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.quizzes}/:quizId/${Routes.subQuizzes}`,
  )
  async listAffectedCohortQuizSubQuizzes(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const pathSubQuizzes =
      await this.listAffectedCohortQuizSubQuizzesUseCase.execute({
        cohortId,
        instructorId,
        quizId,
      })

    if (pathSubQuizzes.isLeft()) {
      const { code, message, status } = pathSubQuizzes.error
      throw new HttpException({ code, message }, status)
    }

    return { subQuizzes: pathSubQuizzes.value }
  }
}
