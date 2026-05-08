import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { GraphModule } from "../../graph/graph.module"
import { UserModule } from "../../user/user.module"
import { EdgeModule } from "../edge.module"
import { CreateEdgeController } from "./create-edge.controller"
import { CreateEdgeUseCase } from "./create-edge-use-case"

@Module({
  controllers: [CreateEdgeController],
  imports: [AccessModule, UserModule, EdgeModule, GraphModule],
  providers: [{ provide: UseCases.createEdge, useClass: CreateEdgeUseCase }],
})
export class CreateEdgeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateEdgeController)
  }
}
