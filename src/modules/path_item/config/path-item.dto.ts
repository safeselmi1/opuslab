import { TEntity } from "../../graph/config/graph.domain"

export class PathItemDTO {
  constructor(
    public readonly pathItemId: string,
    public readonly path: string,
    public readonly entity: string,
    public readonly entityType: TEntity,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly prevItem?: string,
    public readonly nextItem?: string,
  ) {}
}
