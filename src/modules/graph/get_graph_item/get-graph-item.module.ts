import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { GraphModule } from "../graph.module"
import { GetGraphItemController } from "./get-graph-item.controller"
import { GetGraphItemUseCase } from "./get-graph-item-use-case"

@Module({
  controllers: [GetGraphItemController],
  imports: [AccessModule, UserModule, GraphModule],
  providers: [
    { provide: UseCases.getGraphItem, useClass: GetGraphItemUseCase },
  ],
})
export class GetGraphItemModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetGraphItemController)
  }
}
