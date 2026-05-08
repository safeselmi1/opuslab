import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChoiceQuestionModule } from "../../choice_question/choice-question.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CompletedChoiceQuestionModule } from "../../completed_choice_question/completed-choice-question.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortChoiceQuestionSubmissionController } from "./get-affected-cohort-choice-question-submission.controller"
import { GetAffectedCohortChoiceQuestionSubmissionUseCase } from "./get-affected-cohort-choice-question-submission-use-case"

@Module({
  controllers: [GetAffectedCohortChoiceQuestionSubmissionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    PathModule,
    PathItemModule,
    QuizModule,
    ChoiceQuestionModule,
    CompletedChoiceQuestionModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortChoiceQuestionSubmission,
      useClass: GetAffectedCohortChoiceQuestionSubmissionUseCase,
    },
  ],
})
export class GetAffectedCohortChoiceQuestionSubmissionModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortChoiceQuestionSubmissionController)
  }
}
