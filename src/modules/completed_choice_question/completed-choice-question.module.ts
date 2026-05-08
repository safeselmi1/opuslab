import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedChoiceQuestionSchema } from "../../../database/mongo/models/completed-choice-question"
import { CompletedChoiceQuestionMapper } from "./config/completed-choice-question.mapper"
import { CompletedChoiceQuestionRepo } from "./config/completed-choice-question.repo"

const completedChoiceQuestionModel = MongooseModule.forFeature([
  {
    name: Models.completedChoiceQuestions,
    schema: CompletedChoiceQuestionSchema,
  },
])

@Module({
  exports: [
    {
      provide: Mappers.completedChoiceQuestion,
      useClass: CompletedChoiceQuestionMapper,
    },
    {
      provide: Repos.completedChoiceQuestion,
      useClass: CompletedChoiceQuestionRepo,
    },
  ],
  imports: [completedChoiceQuestionModel],
  providers: [
    {
      provide: Mappers.completedChoiceQuestion,
      useClass: CompletedChoiceQuestionMapper,
    },
    {
      provide: Repos.completedChoiceQuestion,
      useClass: CompletedChoiceQuestionRepo,
    },
  ],
})
export class CompletedChoiceQuestionModule {}
