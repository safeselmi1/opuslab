import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { EnrolledChallengeModule } from "../enrolled-challenge.module"
import { UploadChallengeController } from "./upload-challenge.controller"
import { UploadChallengeUseCase } from "./upload-challenge-use-case"

@Module({
  controllers: [UploadChallengeController],
  imports: [AccessModule, UserModule, EnrolledChallengeModule, ChallengeModule],
  providers: [
    { provide: UseCases.uploadChallenge, useClass: UploadChallengeUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class UploadChallengeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UploadChallengeController)
  }
}
