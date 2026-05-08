import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import { Jobs, Queues, Repos } from "src/utils/constants"

import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../config/i-sub-quiz-metadata.repo"
import { NewSubQuizCreatedArgs } from "./sub-quiz-created.events"

@Processor(Queues.subQuizCreated)
export class SubQuizCreatedConsumer {
  constructor(
    @Inject(Repos.subQuizMetadata)
    private readonly subQuizMetadataRepo: ISubQuizMetadataRepo,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
  ) {}

  @Process(Jobs.newSubQuizCreated)
  async newSubQuizMetadata({ data }: Job<NewSubQuizCreatedArgs>) {
    const existingQuiz = await this.quizRepo.getById({ quizId: data.quizId })

    if (existingQuiz) {
      const existingSubQuiz = await this.subQuizMetadataRepo.get({
        questionId: data.questionId,
        quizId: data.quizId,
      })

      if (existingSubQuiz) {
        const subQuizzes = await this.subQuizMetadataRepo.listByQuizId(
          data.quizId,
        )

        await this.quizRepo.save({
          ...existingQuiz,
          difficulty: Math.round(
            subQuizzes.reduce((prev, curr) => prev + curr.difficulty, 0) /
              subQuizzes.length,
          ),
          questionsCount: subQuizzes.length,
          score: subQuizzes.reduce((prev, curr) => prev + curr.score, 0),
          totalTime: subQuizzes.reduce(
            (prev, curr) => prev + curr.estimatedTime,
            0,
          ),
          updatedAt: new Date(),
        })
      }
    }
  }
}
