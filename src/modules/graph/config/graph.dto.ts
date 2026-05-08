import { Position } from "src/utils/types"

import { TEntity } from "./graph.domain"

export class GraphDTO {
  constructor(
    public readonly graphId: string,
    public readonly position: Position,
    public readonly entity: string,
    public readonly entityType: TEntity,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
