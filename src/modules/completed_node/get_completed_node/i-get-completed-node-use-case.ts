import { Either } from "../../../utils/either"
import { NodeNotCompleted, PathNotEnrolled } from "../../../utils/types"
import { CompletedNodeDTO } from "../config/completed-node.dto"

export type GetCompletedNodeArgs = {
  entityId: string
  pathId: string
  studentId: string
}

export type GetCompletedNodeResult = Either<
  NodeNotCompleted | PathNotEnrolled,
  CompletedNodeDTO
>

export interface IGetCompletedNodeUseCase {
  execute(args: GetCompletedNodeArgs): Promise<GetCompletedNodeResult>
}
