import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortMemberModule } from "../cohort-member.module"
import { ListCohortMembersController } from "./list-cohort-members.controller"
import { ListCohortMembersUseCase } from "./list-cohort-members-use-case"

@Module({
  controllers: [ListCohortMembersController],
  imports: [AccessModule, UserModule, CohortMemberModule, CohortModule],
  providers: [
    {
      provide: UseCases.listCohortMembers,
      useClass: ListCohortMembersUseCase,
    },
  ],
})
export class ListCohortMembersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCohortMembersController)
  }
}
