import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { CollectAnalyticsDataController } from "./collect-analytics-data.controller"

@Module({
  controllers: [CollectAnalyticsDataController],
  imports: [AccessModule, UserModule],
  providers: [{ provide: Providers.eventHub, useClass: EventHub }],
})
export class CollectAnalyticsDataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CollectAnalyticsDataController)
  }
}
