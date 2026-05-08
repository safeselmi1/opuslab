import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { MaterialModule } from "../../material/material.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortMaterialsController } from "./list-affected-cohort-materials.controller"
import { ListAffectedCohortMaterialsUseCase } from "./list-affected-cohort-materials-use-case"

@Module({
  controllers: [ListAffectedCohortMaterialsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    MaterialModule,
    CohortInstructorModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortMaterials,
      useClass: ListAffectedCohortMaterialsUseCase,
    },
  ],
})
export class ListAffectedCohortMaterialsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortMaterialsController)
  }
}
