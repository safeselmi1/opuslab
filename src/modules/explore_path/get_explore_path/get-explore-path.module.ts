import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { GetExplorePathController } from "./get-explore-path.controller"
import { GetExplorePathUseCase } from "./get-explore-path-use-case"

@Module({
  controllers: [GetExplorePathController],
  imports: [AccessModule, UserModule, PathModule],
  providers: [
    {
      provide: UseCases.getExplorePath,
      useClass: GetExplorePathUseCase,
    },
  ],
})
export class GetExplorePathModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetExplorePathController)
  }
}
