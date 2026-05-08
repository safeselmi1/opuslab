import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

export interface INodeCompletedEvent {
  newCompletedNode(args: NewCompletedNodeArgs): Promise<void>
}

export type NewCompletedNodeArgs = {
  entityId: string
  pathId: string
  studentId: string
}

@Injectable()
export class NodeCompletedEvent implements INodeCompletedEvent {
  constructor(
    @InjectQueue(Queues.nodeCompleted)
    private readonly completedNodeQueue: Queue,
  ) {}

  async newCompletedNode(args: NewCompletedNodeArgs): Promise<void> {
    await this.completedNodeQueue.add(Jobs.newCompletedNode, args)
  }
}
