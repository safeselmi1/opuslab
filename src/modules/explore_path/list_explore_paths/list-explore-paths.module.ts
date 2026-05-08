import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { ListExplorePathsController } from "./list-explore-paths.controller"
import { ListExplorePathsUseCase } from "./list-explore-paths-use-case"

@Module({
  controllers: [ListExplorePathsController],
  imports: [AccessModule, UserModule, PathModule],
  providers: [
    {
      provide: UseCases.listExplorePaths,
      useClass: ListExplorePathsUseCase,
    },
  ],
})
export class ListExplorePathsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListExplorePathsController)
  }
}
