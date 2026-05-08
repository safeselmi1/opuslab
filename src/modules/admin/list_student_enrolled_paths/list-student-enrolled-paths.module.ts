import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { UserModule } from "../../user/user.module"
import { ListStudentEnrolledPathsController } from "./list-student-enrolled-paths.controller"
import { ListStudentEnrolledPathsUseCase } from "./list-student-enrolled-paths-use-case"

@Module({
  controllers: [ListStudentEnrolledPathsController],
  imports: [AccessModule, UserModule, EnrolledPathModule],
  providers: [
    {
      provide: UseCases.listStudentEnrolledPaths,
      useClass: ListStudentEnrolledPathsUseCase,
    },
  ],
})
export class ListStudentEnrolledPathsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListStudentEnrolledPathsController)
  }
}
