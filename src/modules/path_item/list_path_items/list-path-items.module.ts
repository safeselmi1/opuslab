import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { PathItemModule } from "../path-item.module"
import { ListPathItemsController } from "./list-path-items.controller"
import { ListPathItemsUseCase } from "./list-path-items-use-case"

@Module({
  controllers: [ListPathItemsController],
  imports: [AccessModule, UserModule, PathModule, PathItemModule],
  providers: [
    {
      provide: UseCases.listPathItems,
      useClass: ListPathItemsUseCase,
    },
  ],
})
export class ListPathItemsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListPathItemsController)
  }
}
