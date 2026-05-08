import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { EventModule } from "../../event/event.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortEventsController } from "./list-affected-cohort-event.controller"
import { ListAffectedCohortEventsUseCase } from "./list-affected-cohort-event-use-case"

@Module({
  controllers: [ListAffectedCohortEventsController],
  imports: [
    AccessModule,
    UserModule,
    EventModule,
    CohortModule,
    CohortInstructorModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortEvents,
      useClass: ListAffectedCohortEventsUseCase,
    },
  ],
})
export class ListAffectedCohortEventsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortEventsController)
  }
}
