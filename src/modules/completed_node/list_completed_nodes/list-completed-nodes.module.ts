import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { UserModule } from "../../user/user.module"
import { CompletedNodeModule } from "../completed-node.module"
import { ListCompletedNodeUseCase } from "./list-completed-node-use-case"
import { ListCompletedNodesController } from "./list-completed-nodes.controller"

@Module({
  controllers: [ListCompletedNodesController],
  imports: [AccessModule, UserModule, CompletedNodeModule, EnrolledPathModule],
  providers: [
    {
      provide: UseCases.listCompletedNodes,
      useClass: ListCompletedNodeUseCase,
    },
  ],
})
export class ListCompletedNodesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCompletedNodesController)
  }
}
