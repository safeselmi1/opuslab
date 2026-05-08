import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { EnrolledChallengeModule } from "../../enrolled_challenge/enrolled-challenge.module"
import { UserModule } from "../../user/user.module"
import { ListChallengeSubmissionsController } from "./list-challenge-submissions.controller"
import { ListChallengeSubmissionsUseCase } from "./list-challenge-submissions-use-case"

@Module({
  controllers: [ListChallengeSubmissionsController],
  imports: [AccessModule, UserModule, ChallengeModule, EnrolledChallengeModule],
  providers: [
    {
      provide: UseCases.listChallengeSubmissions,
      useClass: ListChallengeSubmissionsUseCase,
    },
  ],
})
export class ListChallengeSubmissionsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListChallengeSubmissionsController)
  }
}
