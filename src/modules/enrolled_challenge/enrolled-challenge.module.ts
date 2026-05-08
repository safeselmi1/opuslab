import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { EnrolledChallengeSchema } from "../../../database/mongo/models/enrolled-challenge"
import { EnrolledChallengeRepo } from "./config/enrolled-challenge.repo"
import { EnrolledChallengeMapper } from "./config/enrolled-challenges.mapper"

const enrolledChallengeModel = MongooseModule.forFeature([
  { name: Models.enrolledChallenges, schema: EnrolledChallengeSchema },
])

@Module({
  exports: [
    { provide: Repos.enrolledChallenge, useClass: EnrolledChallengeRepo },
    { provide: Mappers.enrolledChallenge, useClass: EnrolledChallengeMapper },
  ],
  imports: [enrolledChallengeModel],
  providers: [
    { provide: Mappers.enrolledChallenge, useClass: EnrolledChallengeMapper },
    { provide: Repos.enrolledChallenge, useClass: EnrolledChallengeRepo },
  ],
})
export class EnrolledChallengeModule {}
