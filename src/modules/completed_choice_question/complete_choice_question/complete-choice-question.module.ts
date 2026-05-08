import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChoiceQuestionModule } from "../../choice_question/choice-question.module"
import { CompletedQuizModule } from "../../completed_quiz/completed-quiz.module"
import { CompletedSubQuizModule } from "../../completed_sub_quiz/completed-sub-quiz.module"
import { SubQuizCompletedModule } from "../../completed_sub_quiz/sub_quiz_completed/sub-quiz-completed.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { SubQuizMetadataModule } from "../../sub_quiz_metadata/sub-quiz-metadata.module"
import { UserModule } from "../../user/user.module"
import { CompletedChoiceQuestionModule } from "../completed-choice-question.module"
import { CompleteChoiceQuestionController } from "./complete-choice-question.controller"
import { CompleteChoiceQuestionUseCase } from "./complete-choice-question-use-case"

@Module({
  controllers: [CompleteChoiceQuestionController],
  imports: [
    AccessModule,
    UserModule,
    CompletedChoiceQuestionModule,
    PathModule,
    QuizModule,
    PathItemModule,
    ChoiceQuestionModule,
    SubQuizMetadataModule,
    EnrolledPathModule,
    CompletedQuizModule,
    CompletedSubQuizModule,
    SubQuizCompletedModule,
  ],
  providers: [
    {
      provide: UseCases.completeChoiceQuestion,
      useClass: CompleteChoiceQuestionUseCase,
    },
  ],
})
export class CompleteChoiceQuestionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompleteChoiceQuestionController)
  }
}
