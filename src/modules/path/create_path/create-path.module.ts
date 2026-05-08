import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { PathModule } from "../path.module"
import { CreatePathController } from "./create-path.controller"
import { CreatePathUseCase } from "./create-path-use-case"

@Module({
  controllers: [CreatePathController],
  imports: [AccessModule, UserModule, PathModule],
  providers: [{ provide: UseCases.createPath, useClass: CreatePathUseCase }],
})
export class CreatePathModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreatePathController)
  }
}
