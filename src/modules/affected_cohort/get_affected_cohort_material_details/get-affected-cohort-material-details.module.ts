import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CheckpointModule } from "../../checkpoint/checkpoint.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { MaterialModule } from "../../material/material.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortMaterialDetailsController } from "./get-affected-cohort-material-details.controller"
import { GetAffectedCohortMaterialDetailsUseCase } from "./get-affected-cohort-material-details-use-case"

@Module({
  controllers: [GetAffectedCohortMaterialDetailsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    MaterialModule,
    CohortInstructorModule,
    CheckpointModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortMaterialDetails,
      useClass: GetAffectedCohortMaterialDetailsUseCase,
    },
  ],
})
export class GetAffectedCohortMaterialDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortMaterialDetailsController)
  }
}
