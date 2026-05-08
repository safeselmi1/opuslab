import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { ChallengeSchema } from "../../../database/mongo/models/challenge"
import { ChallengeMapper } from "./config/challenge.mapper"
import { ChallengeRepo } from "./config/challenge.repo"

const challengeModel = MongooseModule.forFeature([
  { name: Models.challenges, schema: ChallengeSchema },
])

@Module({
  exports: [
    { provide: Repos.challenge, useClass: ChallengeRepo },
    { provide: Mappers.challenge, useClass: ChallengeMapper },
  ],
  imports: [challengeModel],
  providers: [
    { provide: Mappers.challenge, useClass: ChallengeMapper },
    { provide: Repos.challenge, useClass: ChallengeRepo },
  ],
})
export class ChallengeModule {}
