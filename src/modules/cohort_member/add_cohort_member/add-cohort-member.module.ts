import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortMemberModule } from "../cohort-member.module"
import { StudentJoinedCohortModule } from "../student_joined_cohort/student-joined-cohort.module"
import { AddCohortMemberController } from "./add-cohort-member.controller"
import { AddCohortMemberUseCase } from "./add-cohort-member-use-case"

@Module({
  controllers: [AddCohortMemberController],
  imports: [
    AccessModule,
    UserModule,
    CohortMemberModule,
    CohortModule,
    StudentJoinedCohortModule,
  ],
  providers: [
    {
      provide: UseCases.addCohortMember,
      useClass: AddCohortMemberUseCase,
    },
  ],
})
export class AddCohortMemberModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(AddCohortMemberController)
  }
}
