import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { MaterialModule } from "../../material/material.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortMaterialController } from "./get-affected-cohort-material.controller"
import { GetAffectedCohortMaterialUseCase } from "./get-affected-cohort-material-use-case"

@Module({
  controllers: [GetAffectedCohortMaterialController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    MaterialModule,
    CohortInstructorModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortMaterial,
      useClass: GetAffectedCohortMaterialUseCase,
    },
  ],
})
export class GetAffectedCohortMaterialModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortMaterialController)
  }
}
