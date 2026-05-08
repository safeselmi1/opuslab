import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { MaterialModule } from "../../material/material.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { QuizModule } from "../../quiz/quiz.module"
import { UserModule } from "../../user/user.module"
import { CompletedQuizModule } from "../completed-quiz.module"
import { StartQuizController } from "./start-quiz.controller"
import { StartQuizUseCase } from "./start-quiz-use-case"

@Module({
  controllers: [StartQuizController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedQuizModule,
    CompletedNodeModule,
    PathModule,
    PathItemModule,
    QuizModule,
    CohortModule,
    FollowUpSessionModule,
    MaterialModule,
  ],
  providers: [
    { provide: UseCases.startQuiz, useClass: StartQuizUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class StartQuizModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(StartQuizController)
  }
}
