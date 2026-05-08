import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { GetChallengeMetadataController } from "./get-challenge-metadata.controller"
import { GetChallengeMetadataUseCase } from "./get-challenge-metadata-use-case"

@Module({
  controllers: [GetChallengeMetadataController],
  imports: [AccessModule, UserModule, ChallengeModule],
  providers: [
    {
      provide: UseCases.getChallengeMetadata,
      useClass: GetChallengeMetadataUseCase,
    },
  ],
})
export class GetChallengeMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetChallengeMetadataController)
  }
}
