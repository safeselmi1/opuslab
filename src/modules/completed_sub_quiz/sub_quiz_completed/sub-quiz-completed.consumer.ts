import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import { Events, Jobs, Providers, Queues, Repos } from "src/utils/constants"

import { IEventHub } from "../../../providers/event-hub"
import { ICompletedNodeRepo } from "../../completed_node/config/i-completed-node.repo"
import { INodeCompletedEvent } from "../../completed_node/node_completed/node-completed.event"
import { ICompletedQuizRepo } from "../../completed_quiz/config/i-completed-quiz.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { IStatisticsRepo } from "../../statistics/config/i-statistics.repo"
import { ICompletedSubQuizRepo } from "../config/i-completed-sub-quiz.repo"
import { NewCompletedSubQuizArgs } from "./sub-quiz-completed.event"

@Processor(Queues.completedSubQuiz)
export class SubQuizCompletedConsumer {
  constructor(
    @Inject(Repos.statistics) private readonly statisticsRepo: IStatisticsRepo,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.completedQuiz)
    private readonly completedQuizRepo: ICompletedQuizRepo,
    @Inject(Repos.completedSubQuiz)
    private readonly completedSubQuizRepo: ICompletedSubQuizRepo,
    @Inject(Events.completedNode)
    private readonly completedNodeEvent: INodeCompletedEvent,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
  ) {}

  @Process(Jobs.newCompletedSubQuiz)
  async newCompletedSubQuiz({ data }: Job<NewCompletedSubQuizArgs>) {
    const existingQuiz = await this.quizRepo.getById({ quizId: data.quizId })
    if (!existingQuiz) return

    const existingCompletedNode = await this.completedNodeRepo.get({
      entityId: data.quizId,
      pathId: data.pathId,
      studentId: data.studentId,
    })

    if (!existingCompletedNode) return

    const existingCompletedQuiz = await this.completedQuizRepo.get({
      pathId: data.pathId,
      quizId: data.quizId,
      studentId: data.studentId,
    })

    if (!existingCompletedQuiz) return

    const existingCompletedSubQuiz = await this.completedSubQuizRepo.get({
      pathId: data.pathId,
      questionId: data.questionId,
      quizId: data.quizId,
      studentId: data.studentId,
    })

    if (!existingCompletedSubQuiz) return

    await this.eventHub.send({
      activity: "validate-question",
      createdAt: new Date(),
      payload: {
        pathId: data.pathId,
        questionId: data.questionId,
        quizId: data.quizId,
        studentId: data.studentId,
      },
    })

    const completedSubQuizzesCount =
      existingCompletedQuiz.completedSubQuizzes + 1

    const passedTime =
      existingCompletedQuiz.passedTime + existingCompletedSubQuiz.passedTime

    const isCompleted = completedSubQuizzesCount >= existingQuiz.questionsCount

    const endedAt = isCompleted ? new Date() : undefined
    await this.completedQuizRepo.save({
      ...existingCompletedQuiz,
      completedSubQuizzes: completedSubQuizzesCount,
      endedAt,
      isCompleted,
      passedTime,
      score: existingCompletedQuiz.score + existingCompletedSubQuiz.score,
    })

    await this.completedNodeRepo.save({
      ...existingCompletedNode,
      endedAt,
      isCompleted,
      passedTime,
      score: existingCompletedNode.score + existingCompletedSubQuiz.score,
    })

    if (isCompleted) {
      await this.completedNodeEvent.newCompletedNode({
        entityId: data.quizId,
        pathId: data.pathId,
        studentId: data.studentId,
      })

      await this.eventHub.send({
        activity: "completed-quiz",
        createdAt: new Date(),
        payload: {
          completedAt: endedAt,
          pathId: data.pathId,
          quizId: data.quizId,
          studentId: data.studentId,
        },
      })
    }

    const existingStatistics = await this.statisticsRepo.get(data.studentId)
    await this.statisticsRepo.update({
      score: existingStatistics
        ? existingStatistics.score + existingCompletedQuiz.score
        : existingCompletedQuiz.score,
      student: data.studentId,
    })
  }
}
