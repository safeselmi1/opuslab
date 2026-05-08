import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { QuizModule } from "../../quiz/quiz.module"
import { UserModule } from "../../user/user.module"
import { CompletedQuizController } from "./get-quiz-metadata.controller"
import { GetQuizMetadataUseCase } from "./get-quiz-metadata-use-case"

@Module({
  controllers: [CompletedQuizController],
  imports: [AccessModule, UserModule, QuizModule],
  providers: [
    {
      provide: UseCases.getQuizMetadata,
      useClass: GetQuizMetadataUseCase,
    },
  ],
})
export class GetQuizMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedQuizController)
  }
}
