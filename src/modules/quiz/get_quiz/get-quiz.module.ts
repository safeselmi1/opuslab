import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { QuizModule } from "../quiz.module"
import { GetQuizController } from "./get-quiz.controller"
import { GetQuizUseCase } from "./get-quiz-use-case"

@Module({
  controllers: [GetQuizController],
  imports: [AccessModule, UserModule, QuizModule],
  providers: [{ provide: UseCases.getQuiz, useClass: GetQuizUseCase }],
})
export class GetQuizModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(JwtMiddleware, LoggedMiddleware).forRoutes(GetQuizController)
  }
}
