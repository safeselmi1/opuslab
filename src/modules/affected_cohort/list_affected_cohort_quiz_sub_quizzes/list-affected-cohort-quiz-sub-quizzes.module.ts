import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { SubQuizMetadataModule } from "../../sub_quiz_metadata/sub-quiz-metadata.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortQuizSubQuizzesController } from "./list-affected-cohort-quiz-sub-quizzes.controller"
import { ListAffectedCohortQuizSubQuizzesUseCase } from "./list-affected-cohort-quiz-sub-quizzes-use-case"

@Module({
  controllers: [ListAffectedCohortQuizSubQuizzesController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    PathModule,
    PathItemModule,
    QuizModule,
    SubQuizMetadataModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortQuizSubQuizzes,
      useClass: ListAffectedCohortQuizSubQuizzesUseCase,
    },
  ],
})
export class ListAffectedCohortQuizSubQuizzesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortQuizSubQuizzesController)
  }
}
