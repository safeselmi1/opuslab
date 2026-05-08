import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { ListExplorePathItemsController } from "./list-explore-path-items.controller"
import { ListExplorePathItemsUseCase } from "./list-explore-path-items-use-case"

@Module({
  controllers: [ListExplorePathItemsController],
  imports: [AccessModule, UserModule, PathModule, PathItemModule],
  providers: [
    {
      provide: UseCases.listExplorePathItems,
      useClass: ListExplorePathItemsUseCase,
    },
  ],
})
export class ListExplorePathItemsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListExplorePathItemsController)
  }
}
