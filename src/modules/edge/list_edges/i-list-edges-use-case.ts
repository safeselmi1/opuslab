import { Either } from "src/utils/either"

import { EdgeDTO } from "../config/edge.dto"

export interface IListEdgesUseCase {
  execute(): Promise<ListEdgesResult>
}

export type ListEdgesResult = Either<never, Array<EdgeDTO>>
