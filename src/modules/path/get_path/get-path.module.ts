import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { PathModule } from "../path.module"
import { GetPathController } from "./get-path.controller"
import { GetPathUseCase } from "./get-path-use-case"

@Module({
  controllers: [GetPathController],
  imports: [AccessModule, UserModule, PathModule],
  providers: [{ provide: UseCases.getPath, useClass: GetPathUseCase }],
})
export class GetPathModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(JwtMiddleware, LoggedMiddleware).forRoutes(GetPathController)
  }
}
