import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedCheckpointSchema } from "../../../database/mongo/models/completed-checkpoint"
import { CompletedCheckpointMapper } from "./config/completed-checkpoint.mapper"
import { CompletedCheckpointRepo } from "./config/completed-checkpoint.repo"

const completedCheckpointModel = MongooseModule.forFeature([
  { name: Models.completedCheckpoints, schema: CompletedCheckpointSchema },
])

@Module({
  exports: [
    {
      provide: Repos.completedCheckpoint,
      useClass: CompletedCheckpointRepo,
    },
    {
      provide: Mappers.completedCheckpoint,
      useClass: CompletedCheckpointMapper,
    },
  ],
  imports: [completedCheckpointModel],
  providers: [
    {
      provide: Mappers.completedCheckpoint,
      useClass: CompletedCheckpointMapper,
    },
    {
      provide: Repos.completedCheckpoint,
      useClass: CompletedCheckpointRepo,
    },
  ],
})
export class CompletedCheckpointModule {}
