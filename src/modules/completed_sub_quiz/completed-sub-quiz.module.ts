import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedSubQuizSchema } from "../../../database/mongo/models/completed-sub-quiz"
import { CompletedSubQuizMapper } from "./config/completed-sub-quiz.mapper"
import { CompletedSubQuizRepo } from "./config/completed-sub-quiz.repo"

const completedSubQuizModel = MongooseModule.forFeature([
  { name: Models.completedSubQuizzes, schema: CompletedSubQuizSchema },
])

@Module({
  exports: [
    { provide: Mappers.completedSubQuiz, useClass: CompletedSubQuizMapper },
    { provide: Repos.completedSubQuiz, useClass: CompletedSubQuizRepo },
  ],
  imports: [completedSubQuizModel],
  providers: [
    { provide: Mappers.completedSubQuiz, useClass: CompletedSubQuizMapper },
    { provide: Repos.completedSubQuiz, useClass: CompletedSubQuizRepo },
  ],
})
export class CompletedSubQuizModule {}
