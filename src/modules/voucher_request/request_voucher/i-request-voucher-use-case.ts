import { Either } from "../../../utils/either"
import {
  PathAlreadyEnrolled,
  PathNotFound,
  SuccessMessage,
} from "../../../utils/types"

export interface IRequestVoucherUseCase {
  execute(args: RequestVoucherArgs): Promise<RequestVoucherResult>
}

export type RequestVoucherArgs = {
  paths: Array<string>
  studentId: string
}

export type RequestVoucherResult = Either<
  PathAlreadyEnrolled | PathNotFound,
  SuccessMessage
>
