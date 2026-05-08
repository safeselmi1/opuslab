import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortPathItemsController } from "./list-affected-cohort-path-items.controller"
import { ListAffectedCohortPathItemsUseCase } from "./list-affected-cohort-path-items-use-case"

@Module({
  controllers: [ListAffectedCohortPathItemsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    PathModule,
    PathItemModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortPathItems,
      useClass: ListAffectedCohortPathItemsUseCase,
    },
  ],
})
export class ListAffectedCohortPathItemsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortPathItemsController)
  }
}
