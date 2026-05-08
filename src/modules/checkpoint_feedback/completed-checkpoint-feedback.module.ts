import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { CompletedCheckpointFeedbackSchema } from "../../../database/mongo/models/completed-checkpoint-feedback"
import { Mappers, Models, Repos } from "../../utils/constants"
import { CompletedCheckpointFeedbackMapper } from "./config/completed-checkpoint-feedback.mapper"
import { CompletedCheckpointFeedbackRepo } from "./config/completed-checkpoint-feedback.repo"

const completedCheckpointFeedbackModel = MongooseModule.forFeature([
  {
    name: Models.completedCheckpointsFeedback,
    schema: CompletedCheckpointFeedbackSchema,
  },
])

@Module({
  exports: [
    {
      provide: Repos.completedCheckpointFeedback,
      useClass: CompletedCheckpointFeedbackRepo,
    },
    {
      provide: Mappers.completedCheckpointFeedback,
      useClass: CompletedCheckpointFeedbackMapper,
    },
  ],
  imports: [completedCheckpointFeedbackModel],
  providers: [
    {
      provide: Repos.completedCheckpointFeedback,
      useClass: CompletedCheckpointFeedbackRepo,
    },
    {
      provide: Mappers.completedCheckpointFeedback,
      useClass: CompletedCheckpointFeedbackMapper,
    },
  ],
})
export class CompletedCheckpointFeedbackModule {}
