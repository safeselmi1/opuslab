import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { MaterialModule } from "../material.module"
import { GetMaterialController } from "./get-material.controller"
import { GetMaterialUseCase } from "./get-material-use-case"

@Module({
  controllers: [GetMaterialController],
  imports: [AccessModule, UserModule, MaterialModule, CohortModule],
  providers: [
    {
      provide: UseCases.getMaterial,
      useClass: GetMaterialUseCase,
    },
  ],
})
export class GetMaterialModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetMaterialController)
  }
}
