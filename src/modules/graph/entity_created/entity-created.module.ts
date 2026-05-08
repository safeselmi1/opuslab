import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues } from "../../../utils/constants"
import { GraphModule } from "../graph.module"
import { EntityCreatedConsumer } from "./entity-created.consumer"
import { EntityCreatedEvent } from "./entity-created.event"

const entityCreatedQueue = BullModule.registerQueue({
  name: Queues.entityCreated,
})

@Module({
  exports: [{ provide: Events.entityCreated, useClass: EntityCreatedEvent }],
  imports: [entityCreatedQueue, GraphModule],
  providers: [
    { provide: Events.entityCreated, useClass: EntityCreatedEvent },
    { provide: Queues.entityCreated, useClass: EntityCreatedConsumer },
  ],
})
export class EntityCreatedModule {}
