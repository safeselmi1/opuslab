import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { GraphModule } from "../graph.module"
import { ListGraphItemsController } from "./list-graph-items.controller"
import { ListGraphItemsUseCase } from "./list-graph-items-use-case"

@Module({
  controllers: [ListGraphItemsController],
  imports: [AccessModule, UserModule, GraphModule],
  providers: [
    { provide: UseCases.listGraphItems, useClass: ListGraphItemsUseCase },
  ],
})
export class ListGraphItemsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListGraphItemsController)
  }
}
