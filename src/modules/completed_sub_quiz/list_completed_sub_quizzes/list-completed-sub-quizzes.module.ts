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
import { UserModule } from "../../user/user.module"
import { CompletedSubQuizModule } from "../completed-sub-quiz.module"
import { ListCompletedSubQuizzesController } from "./list-completed-sub-quizzes.controller"
import { ListCompletedSubQuizzesUseCase } from "./list-completed-sub-quizzes-use-case"

@Module({
  controllers: [ListCompletedSubQuizzesController],
  imports: [
    AccessModule,
    UserModule,
    PathModule,
    QuizModule,
    PathItemModule,
    EnrolledPathModule,
    CompletedQuizModule,
    CompletedSubQuizModule,
  ],
  providers: [
    {
      provide: UseCases.listCompletedSubQuizzes,
      useClass: ListCompletedSubQuizzesUseCase,
    },
  ],
})
export class ListCompletedSubQuizzesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCompletedSubQuizzesController)
  }
}
