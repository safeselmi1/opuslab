import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { EnrolledChallengeModule } from "../enrolled-challenge.module"
import { ListChallengesMetadataController } from "./list-challenges-metadata.controller"
import { ListChallengesMetadataUseCase } from "./list-challenges-metadata-use-case"

@Module({
  controllers: [ListChallengesMetadataController],
  imports: [AccessModule, UserModule, ChallengeModule, EnrolledChallengeModule],
  providers: [
    {
      provide: UseCases.listChallengesMetadata,
      useClass: ListChallengesMetadataUseCase,
    },
  ],
})
export class ListChallengesMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListChallengesMetadataController)
  }
}
