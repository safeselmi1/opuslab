import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { PathModule } from "../path.module"
import { UpdatePathController } from "./update-path.controller"
import { UpdatePathUseCase } from "./update-path-use-case"

@Module({
  controllers: [UpdatePathController],
  imports: [AccessModule, UserModule, PathModule],
  providers: [{ provide: UseCases.updatePath, useClass: UpdatePathUseCase }],
})
export class UpdatePathModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdatePathController)
  }
}
