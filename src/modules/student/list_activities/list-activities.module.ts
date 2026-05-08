import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ActivityModule } from "../../activity/activity.module"
import { UserModule } from "../../user/user.module"
import { ListActivitiesController } from "./list-activities.controller"
import { ListActivitiesUseCase } from "./list-activities-use-case"

@Module({
  controllers: [ListActivitiesController],
  imports: [AccessModule, UserModule, ActivityModule],
  providers: [
    {
      provide: UseCases.listActivities,
      useClass: ListActivitiesUseCase,
    },
  ],
})
export class ListActivitiesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListActivitiesController)
  }
}
