import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

import { Position } from "../../../utils/types"
import { TEntity } from "../config/graph.domain"

export interface IEntityCreatedEvent {
  newCreatedEntity(args: NewCreatedEntityArgs): Promise<void>
}

export type NewCreatedEntityArgs = {
  entityId: string
  entityType: TEntity
  position: Position
}

@Injectable()
export class EntityCreatedEvent implements IEntityCreatedEvent {
  constructor(
    @InjectQueue(Queues.entityCreated)
    private readonly entityCreatedQueue: Queue,
  ) {}

  async newCreatedEntity(args: NewCreatedEntityArgs): Promise<void> {
    await this.entityCreatedQueue.add(Jobs.newCreatedEntity, args)
  }
}
