import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { CompletedQuizModule } from "../../completed_quiz/completed-quiz.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortStudentQuizzesSubmissionsController } from "./list-affected-cohort-student-quizzes-submissions.controller"
import { ListAffectedCohortStudentQuizzesSubmissionsUseCase } from "./list-affected-cohort-student-quizzes-submissions-use-case"

@Module({
  controllers: [ListAffectedCohortStudentQuizzesSubmissionsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    CohortMemberModule,
    CompletedQuizModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortStudentQuizzesSubmissions,
      useClass: ListAffectedCohortStudentQuizzesSubmissionsUseCase,
    },
  ],
})
export class ListAffectedCohortStudentQuizzesSubmissionsModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortStudentQuizzesSubmissionsController)
  }
}
