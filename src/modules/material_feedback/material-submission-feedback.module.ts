import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { MaterialSubmissionFeedbackSchema } from "../../../database/mongo/models/material-submission-feedback"
import { Mappers, Models, Repos } from "../../utils/constants"
import { MaterialSubmissionFeedbackMapper } from "./material-submission-feedback.mapper"
import { MaterialSubmissionFeedbackRepo } from "./material-submission-feedback.repo"

const materialSubmissionFeedbackModel = MongooseModule.forFeature([
  {
    name: Models.materialSubmissionsFeedback,
    schema: MaterialSubmissionFeedbackSchema,
  },
])

@Module({
  exports: [
    {
      provide: Repos.materialSubmissionFeedback,
      useClass: MaterialSubmissionFeedbackRepo,
    },
    {
      provide: Mappers.materialSubmissionFeedback,
      useClass: MaterialSubmissionFeedbackMapper,
    },
  ],
  imports: [materialSubmissionFeedbackModel],
  providers: [
    {
      provide: Repos.materialSubmissionFeedback,
      useClass: MaterialSubmissionFeedbackRepo,
    },
    {
      provide: Mappers.materialSubmissionFeedback,
      useClass: MaterialSubmissionFeedbackMapper,
    },
  ],
})
export class MaterialSubmissionFeedbackModule {}
