import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../user.module"
import { LoggedUserController } from "./logged-user.controller"
import { LoggedUserUseCase } from "./logged-user-use-case"

@Module({
  controllers: [LoggedUserController],
  imports: [AccessModule, UserModule],
  providers: [{ provide: UseCases.loggedUser, useClass: LoggedUserUseCase }],
})
export class LoggedUserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(LoggedUserController)
  }
}
