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
import { IGetAffectedCohortPathQuizDetailsUseCase } from "./i-get-affected-cohort-path-quiz-details-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class GetAffectedCohortPathQuizDetailsController {
  constructor(
    @Inject(UseCases.getAffectedCohortPathQuizDetails)
    private readonly getAffectedCohortPathQuizDetailsUseCase: IGetAffectedCohortPathQuizDetailsUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.quizzes}/:quizId/${Routes.details}`,
  )
  async getAffectedCohortPathQuizDetails(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const affectedCohortQuiz =
      await this.getAffectedCohortPathQuizDetailsUseCase.execute({
        cohortId,
        instructorId,
        quizId,
      })

    if (affectedCohortQuiz.isLeft()) {
      const { code, message, status } = affectedCohortQuiz.error
      throw new HttpException({ code, message }, status)
    }

    return { quiz: affectedCohortQuiz.value }
  }
}
