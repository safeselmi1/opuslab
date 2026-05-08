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
import { IListAffectedCohortStudentQuizzesSubmissionsUseCase } from "./i-list-affected-cohort-student-quizzes-submissions-use-case"

@Controller(Routes.affects)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.instructor))
export class ListAffectedCohortStudentQuizzesSubmissionsController {
  constructor(
    @Inject(UseCases.listAffectedCohortStudentQuizzesSubmissions)
    private readonly listAffectedCohortStudentQuizzesSubmissionUseCase: IListAffectedCohortStudentQuizzesSubmissionsUseCase,
  ) {}

  @Get(
    `${Routes.cohorts}/:cohortId/${Routes.students}/:studentId/${Routes.quizzes}/${Routes.submissions}`,
  )
  async listAffectedCohortStudentQuizzesSubmissionsUseCase(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("studentId", ValidateMongoId) studentId: string,
    @Body("userId", ValidateMongoId) instructorId: string,
  ) {
    const completedQuizzes =
      await this.listAffectedCohortStudentQuizzesSubmissionUseCase.execute({
        cohortId,
        instructorId,
        studentId,
      })

    if (completedQuizzes.isLeft()) {
      const { code, message, status } = completedQuizzes.error
      throw new HttpException({ code, message }, status)
    }

    return { completedQuizzes: completedQuizzes.value }
  }
}
