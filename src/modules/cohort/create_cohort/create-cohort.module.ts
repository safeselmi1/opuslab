import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"
import { TranslatorModule } from "src/modules/translator/translator.module"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { CohortModule } from "../cohort.module"
import { CreateCohortController } from "./create-cohort.controller"
import { CreateCohortUseCase } from "./create-cohort-use-case"

@Module({
  controllers: [CreateCohortController],
  imports: [
    AccessModule,
    UserModule,
    PathModule,
    CohortModule,
    TranslatorModule,
  ],
  providers: [
    {
      provide: UseCases.createCohort,
      useClass: CreateCohortUseCase,
    },
  ],
})
export class CreateCohortModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateCohortController)
  }
}
