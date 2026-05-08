import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortMemberModule } from "../cohort-member.module"
import { StudentExpelledFromCohortModule } from "../student_expelled_from_cohort/student-expelled-from-cohort.module"
import { ExpelCohortMemberController } from "./expel-cohort-member.controller"
import { ExpelCohortMemberUseCase } from "./expel-cohort-member-use-case"

@Module({
  controllers: [ExpelCohortMemberController],
  imports: [
    AccessModule,
    UserModule,
    CohortMemberModule,
    CohortModule,
    StudentExpelledFromCohortModule,
  ],
  providers: [
    {
      provide: UseCases.expelCohortMember,
      useClass: ExpelCohortMemberUseCase,
    },
  ],
})
export class ExpelCohortMemberModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ExpelCohortMemberController)
  }
}
