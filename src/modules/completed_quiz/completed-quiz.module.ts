import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedQuizSchema } from "../../../database/mongo/models/completed-quiz"
import { CompletedQuizMapper } from "./config/completed-quiz.mapper"
import { CompletedQuizRepo } from "./config/completed-quiz.repo"

const completedQuizModel = MongooseModule.forFeature([
  { name: Models.completedQuizzes, schema: CompletedQuizSchema },
])

@Module({
  exports: [
    { provide: Mappers.completedQuiz, useClass: CompletedQuizMapper },
    { provide: Repos.completedQuiz, useClass: CompletedQuizRepo },
  ],
  imports: [completedQuizModel],
  providers: [
    { provide: Mappers.completedQuiz, useClass: CompletedQuizMapper },
    { provide: Repos.completedQuiz, useClass: CompletedQuizRepo },
  ],
})
export class CompletedQuizModule {}
