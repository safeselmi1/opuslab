import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Jobs, Queues, Repos } from "src/utils/constants"
import { generateId } from "src/utils/generate-id"

import { IGraphRepo } from "../config/i-graph.repo"
import { NewCreatedEntityArgs } from "./entity-created.event"

@Processor(Queues.entityCreated)
export class EntityCreatedConsumer {
  constructor(@Inject(Repos.graph) private readonly graphRepo: IGraphRepo) {}

  @Process(Jobs.newCreatedEntity)
  async newCreatedEntity(data: NewCreatedEntityArgs) {
    const createdAt = new Date()

    await this.graphRepo.save({
      createdAt,
      deletedAt: undefined,
      entity: data.entityId,
      entityType: data.entityType,
      graphId: generateId(),
      position: data.position,
      updatedAt: createdAt,
    })
  }
}
