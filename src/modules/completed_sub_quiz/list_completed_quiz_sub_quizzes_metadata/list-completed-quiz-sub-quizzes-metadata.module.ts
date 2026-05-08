import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CompletedQuizModule } from "../../completed_quiz/completed-quiz.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { SubQuizMetadataModule } from "../../sub_quiz_metadata/sub-quiz-metadata.module"
import { UserModule } from "../../user/user.module"
import { CompletedSubQuizModule } from "../completed-sub-quiz.module"
import { ListCompletedQuizSubQuizzesMetadataController } from "./list-completed-quiz-sub-quizzes-metadata.controller"
import { ListCompletedQuizSubQuizzesMetadataUseCase } from "./list-completed-quiz-sub-quizzes-metadata-use-case"

@Module({
  controllers: [ListCompletedQuizSubQuizzesMetadataController],
  imports: [
    AccessModule,
    UserModule,
    PathModule,
    QuizModule,
    PathItemModule,
    EnrolledPathModule,
    CompletedQuizModule,
    CompletedSubQuizModule,
    SubQuizMetadataModule,
  ],
  providers: [
    {
      provide: UseCases.listCompletedQuizSubQuizzesMetadata,
      useClass: ListCompletedQuizSubQuizzesMetadataUseCase,
    },
  ],
})
export class ListCompletedQuizSubQuizzesMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCompletedQuizSubQuizzesMetadataController)
  }
}
