import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { QuizModule } from "../quiz.module"
import { UpdateQuizController } from "./update-quiz.controller"
import { UpdateQuizUseCase } from "./update-quiz-use-case"

@Module({
  controllers: [UpdateQuizController],
  imports: [AccessModule, UserModule, QuizModule],
  providers: [{ provide: UseCases.updateQuiz, useClass: UpdateQuizUseCase }],
})
export class UpdateQuizModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateQuizController)
  }
}
