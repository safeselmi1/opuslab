import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { GraphModule } from "../../graph/graph.module"
import { UserModule } from "../../user/user.module"
import { EdgeModule } from "../edge.module"
import { DeleteEdgeController } from "./delete-edge.controller"
import { DeleteEdgeUseCase } from "./delete-edge-use-case"

@Module({
  controllers: [DeleteEdgeController],
  imports: [AccessModule, UserModule, EdgeModule, GraphModule],
  providers: [{ provide: UseCases.deleteEdge, useClass: DeleteEdgeUseCase }],
})
export class DeleteEdgeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(DeleteEdgeController)
  }
}
