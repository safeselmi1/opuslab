import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CheckpointSchema } from "../../../database/mongo/models/checkpoint"
import { CheckpointMapper } from "./config/checkpoint.mapper"
import { CheckpointRepo } from "./config/checkpoint.repo"

const checkpointModel = MongooseModule.forFeature([
  { name: Models.checkpoints, schema: CheckpointSchema },
])

@Module({
  exports: [
    { provide: Repos.checkpoint, useClass: CheckpointRepo },
    { provide: Mappers.checkpoint, useClass: CheckpointMapper },
  ],
  imports: [checkpointModel],
  providers: [
    { provide: Mappers.checkpoint, useClass: CheckpointMapper },
    { provide: Repos.checkpoint, useClass: CheckpointRepo },
  ],
})
export class CheckpointModule {}
