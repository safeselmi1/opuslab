import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import { Jobs, Providers, Queues, Repos } from "src/utils/constants"

import { IEventHub } from "../../../providers/event-hub"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IStatisticsRepo } from "../../statistics/config/i-statistics.repo"
import { ICompletedNodeRepo } from "../config/i-completed-node.repo"
import { NewCompletedNodeArgs } from "./node-completed.event"

@Processor(Queues.nodeCompleted)
export class NodeCompletedConsumer {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.statistics) private readonly statisticsRepo: IStatisticsRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
  ) {}

  @Process(Jobs.newCompletedNode)
  async newCompletedNode({ data }: Job<NewCompletedNodeArgs>) {
    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: data.pathId,
      studentId: data.studentId,
    })

    if (!existingEnrolledPath) return

    const completedNode = await this.completedNodeRepo.get({
      entityId: data.entityId,
      pathId: data.pathId,
      studentId: data.studentId,
    })

    if (!completedNode) return

    await this.enrolledPathRepo.save({
      ...existingEnrolledPath,
      completedItemsCount: existingEnrolledPath.completedItemsCount + 1,
      score: existingEnrolledPath.score + completedNode.score,
      updatedAt: new Date(),
    })

    // TODO: if path is completed emit an events

    const existingStatistics = await this.statisticsRepo.get(data.studentId)

    await this.statisticsRepo.update({
      score: existingStatistics
        ? existingStatistics.score + completedNode.score
        : completedNode.score,
      student: data.studentId,
    })
  }
}
