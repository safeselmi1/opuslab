import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../user.module"
import { ListUsersController } from "./list-users.controller"
import { ListUsersUseCase } from "./list-users-use-case"

@Module({
  controllers: [ListUsersController],
  imports: [AccessModule, UserModule],
  providers: [{ provide: UseCases.listUsers, useClass: ListUsersUseCase }],
})
export class ListUsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListUsersController)
  }
}
