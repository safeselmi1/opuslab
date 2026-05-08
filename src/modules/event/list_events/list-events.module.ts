import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { EventModule } from "../../event/event.module"
import { UserModule } from "../../user/user.module"
import { ListCohortEventsController } from "./list-events.controller"
import { ListCohortEventsUseCase } from "./list-events-use-case"

@Module({
  controllers: [ListCohortEventsController],
  imports: [AccessModule, UserModule, EventModule, CohortModule],
  providers: [
    {
      provide: UseCases.listCohortEvents,
      useClass: ListCohortEventsUseCase,
    },
  ],
})
export class ListCohortEventsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCohortEventsController)
  }
}
