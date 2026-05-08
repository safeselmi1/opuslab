import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../user.module"
import { GetUserDetailsController } from "./get-user-details.controller"
import { GetUserDetailsUseCase } from "./get-user-details-use-case"

@Module({
  controllers: [GetUserDetailsController],
  imports: [AccessModule, UserModule],
  providers: [
    { provide: UseCases.getUserDetails, useClass: GetUserDetailsUseCase },
  ],
})
export class GetUserDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetUserDetailsController)
  }
}
