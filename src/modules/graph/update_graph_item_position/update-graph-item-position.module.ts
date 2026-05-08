import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { GraphModule } from "../graph.module"
import { UpdateGraphItemPositionController } from "./update-graph-item-position.controller"
import { UpdateGraphItemPositionUseCase } from "./update-graph-item-position-use-case"

@Module({
  controllers: [UpdateGraphItemPositionController],
  imports: [AccessModule, UserModule, GraphModule],
  providers: [
    {
      provide: UseCases.updateGraphItemPosition,
      useClass: UpdateGraphItemPositionUseCase,
    },
  ],
})
export class UpdateGraphItemPositionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateGraphItemPositionController)
  }
}
