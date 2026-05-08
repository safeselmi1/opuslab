import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { EventHub } from "../../../providers/event-hub"
import { Events, Providers, Queues } from "../../../utils/constants"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { NodeCompletedModule } from "../../completed_node/node_completed/node-completed.module"
import { CompletedQuizModule } from "../../completed_quiz/completed-quiz.module"
import { QuizModule } from "../../quiz/quiz.module"
import { StatisticsModule } from "../../statistics/statistics.module"
import { CompletedSubQuizModule } from "../completed-sub-quiz.module"
import { SubQuizCompletedConsumer } from "./sub-quiz-completed.consumer"
import { SubQuizCompletedEvent } from "./sub-quiz-completed.event"

const completedSubQuizQueue = BullModule.registerQueue({
  name: Queues.completedSubQuiz,
})

@Module({
  exports: [
    {
      provide: Events.completedSubQuiz,
      useClass: SubQuizCompletedEvent,
    },
  ],
  imports: [
    completedSubQuizQueue,
    StatisticsModule,
    CompletedNodeModule,
    CompletedQuizModule,
    CompletedSubQuizModule,
    CompletedNodeModule,
    QuizModule,
    NodeCompletedModule,
  ],
  providers: [
    { provide: Events.completedSubQuiz, useClass: SubQuizCompletedEvent },
    { provide: Queues.completedSubQuiz, useClass: SubQuizCompletedConsumer },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class SubQuizCompletedModule {}
