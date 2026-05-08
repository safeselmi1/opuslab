import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { EdgeModule } from "../edge.module"
import { ListEdgesController } from "./list-edges.controller"
import { ListEdgesUseCase } from "./list-edges-use-case"

@Module({
  controllers: [ListEdgesController],
  imports: [AccessModule, UserModule, EdgeModule],
  providers: [{ provide: UseCases.listEdges, useClass: ListEdgesUseCase }],
})
export class ListEdgesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListEdgesController)
  }
}
