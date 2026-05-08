import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortMemberModule } from "../cohort-member.module"
import { GetCohortMemberController } from "./get-cohort-member.controller"
import { GetCohortMemberUseCase } from "./get-cohort-member-use-case"

@Module({
  controllers: [GetCohortMemberController],
  imports: [AccessModule, UserModule, CohortMemberModule, CohortModule],
  providers: [
    {
      provide: UseCases.getCohortMember,
      useClass: GetCohortMemberUseCase,
    },
  ],
})
export class GetCohortMemberModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetCohortMemberController)
  }
}
