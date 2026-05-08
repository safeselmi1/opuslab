import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { PathModule } from "../path.module"
import { ListPathsController } from "./list-paths.controller"
import { ListPathsUseCase } from "./list-paths-use-case"

@Module({
  controllers: [ListPathsController],
  imports: [AccessModule, UserModule, PathModule],
  providers: [{ provide: UseCases.listPaths, useClass: ListPathsUseCase }],
})
export class ListPathsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListPathsController)
  }
}
