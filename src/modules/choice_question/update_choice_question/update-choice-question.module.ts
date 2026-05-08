import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { ChoiceQuestionModule } from "../choice-question.module"
import { UpdateChoiceQuestionController } from "./update-choice-question.controller"
import { UpdateChoiceQuestionUseCase } from "./update-choice-question-use-case"

@Module({
  controllers: [UpdateChoiceQuestionController],
  imports: [AccessModule, UserModule, ChoiceQuestionModule],
  providers: [
    {
      provide: UseCases.updateChoiceQuestion,
      useClass: UpdateChoiceQuestionUseCase,
    },
  ],
})
export class UpdateChoiceQuestionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateChoiceQuestionController)
  }
}
