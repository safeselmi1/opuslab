import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import { SuccessMessage } from "../../../utils/types"

export interface ISubmitVoucherUseCase {
  execute(args: SubmitVoucherArgs): Promise<SubmitVoucherResult>
}

export type SubmitVoucherArgs = {
  code: string
  studentId: string
}

export type SubmitVoucherResult = Either<InvalidExpiredVoucher, SuccessMessage>

type InvalidExpiredVoucher = {
  code: "invalid_expired_voucher"
  message: string
  status: HttpStatus.BAD_REQUEST
}
