import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
// student membership module:
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { EventModule } from "../../event/event.module"
import { UserModule } from "../../user/user.module"
import { ListJoinedCohortEventController } from "./list-joined-cohort-event.controller"
import { ListJoinedCohortEventUseCase } from "./list-joined-cohort-event-use-case"

@Module({
  controllers: [ListJoinedCohortEventController],
  imports: [
    AccessModule,
    UserModule,
    EventModule,
    CohortModule,
    CohortMemberModule,
  ],
  providers: [
    {
      provide: UseCases.listJoinedCohortEvents,
      useClass: ListJoinedCohortEventUseCase,
    },
  ],
})
export class ListJoinedCohortEventModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListJoinedCohortEventController)
  }
}
