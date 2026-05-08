import { TEntity } from "../../graph/config/graph.domain"

export class CompletedNode {
  constructor(
    public readonly path: string,
    public readonly student: string,
    public readonly entityType: TEntity,
    public readonly entity: string,
    public readonly isCompleted: boolean,
    public readonly passedTime: number,
    public readonly score: number,
    public readonly startedAt: Date,
    public readonly endedAt?: Date,
  ) {}
}
