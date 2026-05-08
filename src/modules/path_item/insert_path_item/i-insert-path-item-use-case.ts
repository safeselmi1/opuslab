import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import {
  EdgeNotFound,
  GraphNotFound,
  PathItemNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface IInsertPathItemUseCase {
  execute(args: InsertPathItemArgs): Promise<InsertPathItemResult>
}

export type InsertPathItemArgs = {
  nextItemId: string
  pathItemId: string
}

export type InsertPathItemResult = Either<
  EdgeNotFound | GraphNotFound | PathItemLinked | PathItemNotFound,
  SuccessMessage
>

type PathItemLinked = {
  code: "path_item_linked"
  message: string
  status: HttpStatus.BAD_REQUEST
}
