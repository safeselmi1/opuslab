import { Either } from "../../../utils/either"
import {
  PathNotFound,
  StudentAlreadyEnrolled,
  SuccessMessage,
  UserNotFound,
} from "../../../utils/types"

export type GenerateVoucherArgs = {
  paths: Array<string>
  studentId: string
}

export type GenerateVoucherResult = Either<
  PathNotFound | StudentAlreadyEnrolled | UserNotFound,
  SuccessMessage
>

export interface IGenerateVoucherUseCase {
  execute(args: GenerateVoucherArgs): Promise<GenerateVoucherResult>
}
