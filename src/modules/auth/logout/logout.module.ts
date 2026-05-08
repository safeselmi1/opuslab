import { MiddlewareConsumer, Module } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { RefreshTokenModule } from "../../refresh_token/refresh-token.module"
import { UserModule } from "../../user/user.module"
import { LogoutController } from "./logout.controller"
import { LogoutUseCase } from "./logout-use-case"

@Module({
  controllers: [LogoutController],
  imports: [AccessModule, UserModule, RefreshTokenModule],
  providers: [{ provide: UseCases.logout, useClass: LogoutUseCase }],
})
export class LogoutModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(JwtMiddleware, LoggedMiddleware).forRoutes(LogoutController)
  }
}
