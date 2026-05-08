import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ActivityModule } from "../../activity/activity.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortMemberActivitiesController } from "./list-affected-cohort-member-activities.controller"
import { ListAffectedCohortMemberActivitiesUseCase } from "./list-affected-cohort-member-activities-use-case"

@Module({
  controllers: [ListAffectedCohortMemberActivitiesController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    CohortMemberModule,
    ActivityModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortMemberActivities,
      useClass: ListAffectedCohortMemberActivitiesUseCase,
    },
  ],
})
export class ListAffectedCohortMemberActivitiesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortMemberActivitiesController)
  }
}
