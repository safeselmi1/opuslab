import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { FollowUpSessionSchema } from "../../../database/mongo/models/follow-up-session"
import { Mappers, Models, Repos } from "../../utils/constants"
import { FollowUpSessionMapper } from "./config/follow-up-session.mapper"
import { FollowUpSessionRepo } from "./config/follow-up-session.repo"

const followUpSessionModel = MongooseModule.forFeature([
  { name: Models.followUpSessions, schema: FollowUpSessionSchema },
])

@Module({
  exports: [
    { provide: Repos.followUpSession, useClass: FollowUpSessionRepo },
    { provide: Mappers.followUpSession, useClass: FollowUpSessionMapper },
  ],
  imports: [followUpSessionModel],
  providers: [
    { provide: Repos.followUpSession, useClass: FollowUpSessionRepo },
    { provide: Mappers.followUpSession, useClass: FollowUpSessionMapper },
  ],
})
export class FollowUpSessionModule {}
