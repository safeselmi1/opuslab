import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortMembersController } from "./list-affected-cohort-members.controller"
import { ListAffectedCohortMembersUseCase } from "./list-affected-cohort-members-use-case"

@Module({
  controllers: [ListAffectedCohortMembersController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    CohortMemberModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortMembers,
      useClass: ListAffectedCohortMembersUseCase,
    },
  ],
})
export class ListAffectedCohortMembersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortMembersController)
  }
}
