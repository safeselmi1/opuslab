import { Edge } from "./edge.domain"

export type DeleteEdgeArgs = {
  source: string
  target: string
}

export type GetEdgeArgs = {
  source: string
  target: string
}

export interface IEdgeRepo {
  delete(args: DeleteEdgeArgs): Promise<void>
  get(args: GetEdgeArgs): Promise<Edge | null>
  list(): Promise<Array<Edge>>
  save(args: Edge): Promise<void>
}
