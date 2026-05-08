import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChoiceQuestionModule } from "../../choice_question/choice-question.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { SubQuizMetadataModule } from "../../sub_quiz_metadata/sub-quiz-metadata.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortQuizChoiceQuestionController } from "./get-affected-cohort-quiz-choice-question.controller"
import { GetAffectedCohortQuizChoiceQuestionUseCase } from "./get-affected-cohort-quiz-choice-question-use-case"

@Module({
  controllers: [GetAffectedCohortQuizChoiceQuestionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    PathModule,
    PathItemModule,
    QuizModule,
    SubQuizMetadataModule,
    ChoiceQuestionModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortQuizChoiceQuestion,
      useClass: GetAffectedCohortQuizChoiceQuestionUseCase,
    },
  ],
})
export class GetAffectedCohortQuizChoiceQuestionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortQuizChoiceQuestionController)
  }
}
