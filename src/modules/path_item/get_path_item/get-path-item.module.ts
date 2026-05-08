import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { PathItemModule } from "../path-item.module"
import { GetPathItemController } from "./get-path-item.controller"
import { GetPathItemUseCase } from "./get-path-item-use-case"

@Module({
  controllers: [GetPathItemController],
  imports: [AccessModule, UserModule, PathItemModule],
  providers: [
    {
      provide: UseCases.getPathItem,
      useClass: GetPathItemUseCase,
    },
  ],
})
export class GetPathItemModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetPathItemController)
  }
}
