import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { UserModule } from "../../user/user.module"
import { CompletedNodeModule } from "../completed-node.module"
import { GetCompletedNodeController } from "./get-completed-node.controller"
import { GetCompletedNodeUseCase } from "./get-completed-node-use-case"

@Module({
  controllers: [GetCompletedNodeController],
  imports: [AccessModule, UserModule, CompletedNodeModule, EnrolledPathModule],
  providers: [
    {
      provide: UseCases.getCompletedNode,
      useClass: GetCompletedNodeUseCase,
    },
  ],
})
export class GetCompletedNodeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetCompletedNodeController)
  }
}
