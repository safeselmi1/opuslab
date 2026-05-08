import { CompletedNode } from "./completed-node.domain"

export type GetCompletedNodeArgs = {
  entityId: string
  pathId: string
  studentId: string
}

export interface ICompletedNodeRepo {
  get(args: GetCompletedNodeArgs): Promise<CompletedNode | null>
  list(args: ListCompletedNodesArgs): Promise<Array<CompletedNode>>
  save(args: CompletedNode): Promise<void>
}

export type ListCompletedNodesArgs = {
  pathId: string
  studentId: string
}
