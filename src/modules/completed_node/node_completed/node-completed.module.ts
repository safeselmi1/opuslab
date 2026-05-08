import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { EventHub } from "../../../providers/event-hub"
import { Events, Providers, Queues } from "../../../utils/constants"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { StatisticsModule } from "../../statistics/statistics.module"
import { CompletedNodeModule } from "../completed-node.module"
import { NodeCompletedConsumer } from "./node-completed.consumer"
import { NodeCompletedEvent } from "./node-completed.event"

const nodeCompletedQueue = BullModule.registerQueue({
  name: Queues.nodeCompleted,
})

@Module({
  exports: [{ provide: Events.completedNode, useClass: NodeCompletedEvent }],
  imports: [
    nodeCompletedQueue,
    EnrolledPathModule,
    CompletedNodeModule,
    StatisticsModule,
  ],
  providers: [
    { provide: Queues.nodeCompleted, useClass: NodeCompletedConsumer },
    { provide: Events.completedNode, useClass: NodeCompletedEvent },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class NodeCompletedModule {}
