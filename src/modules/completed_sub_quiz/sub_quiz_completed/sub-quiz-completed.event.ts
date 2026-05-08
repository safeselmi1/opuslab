import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

export interface ISubQuizCompletedEvent {
  newCompletedSubQuiz(args: NewCompletedSubQuizArgs): Promise<void>
}

export type NewCompletedSubQuizArgs = {
  pathId: string
  questionId: string
  quizId: string
  studentId: string
}

@Injectable()
export class SubQuizCompletedEvent implements ISubQuizCompletedEvent {
  constructor(
    @InjectQueue(Queues.completedSubQuiz)
    private readonly completedSubQuizQueue: Queue,
  ) {}

  async newCompletedSubQuiz(args: NewCompletedSubQuizArgs): Promise<void> {
    await this.completedSubQuizQueue.add(Jobs.newCompletedSubQuiz, args)
  }
}
