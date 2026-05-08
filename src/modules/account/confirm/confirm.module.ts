import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CacheModule } from "../../cache/cache.module"
import { UserModule } from "../../user/user.module"
import { ConfirmController } from "./confirm.controller"
import { ConfirmUseCase } from "./confirm-use-case"

@Module({
  controllers: [ConfirmController],
  imports: [AccessModule, UserModule, CacheModule],
  providers: [{ provide: UseCases.confirm, useClass: ConfirmUseCase }],
})
export class ConfirmModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(JwtMiddleware, LoggedMiddleware).forRoutes(ConfirmController)
  }
}
