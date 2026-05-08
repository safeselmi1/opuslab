import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortMemberController } from "./get-affected-cohort-member.controller"
import { GetAffectedCohortMemberUseCase } from "./get-affected-cohort-member-use-case"

@Module({
  controllers: [GetAffectedCohortMemberController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    CohortMemberModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortMember,
      useClass: GetAffectedCohortMemberUseCase,
    },
  ],
})
export class GetAffectedCohortMemberModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortMemberController)
  }
}
