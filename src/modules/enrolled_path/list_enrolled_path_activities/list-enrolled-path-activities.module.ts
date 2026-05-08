import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ActivityModule } from "../../activity/activity.module"
import { UserModule } from "../../user/user.module"
import { EnrolledPathModule } from "../enrolled-path.module"
import { ListEnrolledPathActivitiesController } from "./list-enrolled-path-activities.controller"
import { ListEnrolledPathActivitiesUseCase } from "./list-enrolled-path-activities-use-case"

@Module({
  controllers: [ListEnrolledPathActivitiesController],
  imports: [AccessModule, UserModule, EnrolledPathModule, ActivityModule],
  providers: [
    {
      provide: UseCases.listEnrolledPathActivities,
      useClass: ListEnrolledPathActivitiesUseCase,
    },
  ],
})
export class ListEnrolledPathActivitiesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListEnrolledPathActivitiesController)
  }
}
