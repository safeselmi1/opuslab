import { Either } from "../../../utils/either"
import { PathNotEnrolled } from "../../../utils/types"
import { CompletedNodeDTO } from "../config/completed-node.dto"

export interface IListCompletedNodesUseCase {
  execute(args: ListCompletedNodesArgs): Promise<ListCompletedNodesResult>
}

export type ListCompletedNodesArgs = {
  pathId: string
  studentId: string
}

export type ListCompletedNodesResult = Either<
  PathNotEnrolled,
  Array<CompletedNodeDTO>
>
