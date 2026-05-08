import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EdgeModule } from "../../edge/edge.module"
import { GraphModule } from "../../graph/graph.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { PathItemModule } from "../path-item.module"
import { InsertPathItemController } from "./insert-path-item.controller"
import { InsertPathItemUseCase } from "./insert-path-item-use-case"

@Module({
  controllers: [InsertPathItemController],
  imports: [
    AccessModule,
    UserModule,
    PathModule,
    PathItemModule,
    GraphModule,
    EdgeModule,
  ],
  providers: [
    {
      provide: UseCases.insertNextPathItem,
      useClass: InsertPathItemUseCase,
    },
  ],
})
export class InsertPathItemModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(InsertPathItemController)
  }
}
