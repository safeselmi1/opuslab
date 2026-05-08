import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { ChoiceQuestionModule } from "../choice-question.module"
import { GetChoiceQuestionController } from "./get-choice-question.controller"
import { GetChoiceQuestionUseCase } from "./get-choice-question-use-case"

@Module({
  controllers: [GetChoiceQuestionController],
  imports: [AccessModule, UserModule, ChoiceQuestionModule],
  providers: [
    {
      provide: UseCases.getChoiceQuestion,
      useClass: GetChoiceQuestionUseCase,
    },
  ],
})
export class GetChoiceQuestionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetChoiceQuestionController)
  }
}
