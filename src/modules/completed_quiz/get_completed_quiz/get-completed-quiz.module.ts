import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { UserModule } from "../../user/user.module"
import { CompletedQuizModule } from "../completed-quiz.module"
import { CompletedQuizController } from "./get-completed-quiz.controller"
import { GetCompletedQuizUseCase } from "./get-completed-quiz-use-case"

@Module({
  controllers: [CompletedQuizController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedQuizModule,
    PathModule,
    PathItemModule,
    QuizModule,
  ],
  providers: [
    {
      provide: UseCases.getCompletedQuiz,
      useClass: GetCompletedQuizUseCase,
    },
  ],
})
export class GetCompletedQuizModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedQuizController)
  }
}
