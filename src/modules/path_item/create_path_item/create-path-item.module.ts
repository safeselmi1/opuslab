import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { GraphModule } from "../../graph/graph.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { PathItemModule } from "../path-item.module"
import { CreatePathItemController } from "./create-path-item.controller"
import { CreatePathItemUseCase } from "./create-path-item-use-case"

@Module({
  controllers: [CreatePathItemController],
  imports: [AccessModule, UserModule, PathModule, PathItemModule, GraphModule],
  providers: [
    {
      provide: UseCases.createPathItem,
      useClass: CreatePathItemUseCase,
    },
  ],
})
export class CreatePathItemModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreatePathItemController)
  }
}
