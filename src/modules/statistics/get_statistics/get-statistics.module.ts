import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { StatisticsModule } from "../statistics.module"
import { GetStatisticsController } from "./get-statistics.controller"
import { GetStatisticsUseCase } from "./get-statistics-use-case"

@Module({
  controllers: [GetStatisticsController],
  imports: [AccessModule, UserModule, StatisticsModule],
  providers: [
    {
      provide: UseCases.getStatistics,
      useClass: GetStatisticsUseCase,
    },
  ],
})
export class GetStatisticsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetStatisticsController)
  }
}
