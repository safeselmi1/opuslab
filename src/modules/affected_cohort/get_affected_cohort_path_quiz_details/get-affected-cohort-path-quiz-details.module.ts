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
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortPathQuizDetailsController } from "./get-affected-cohort-path-quiz-details.controller"
import { GetAffectedCohortPathQuizDetailsUseCase } from "./get-affected-cohort-path-quiz-details-use-case"

@Module({
  controllers: [GetAffectedCohortPathQuizDetailsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    PathModule,
    PathItemModule,
    QuizModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortPathQuizDetails,
      useClass: GetAffectedCohortPathQuizDetailsUseCase,
    },
  ],
})
export class GetAffectedCohortPathQuizDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortPathQuizDetailsController)
  }
}
