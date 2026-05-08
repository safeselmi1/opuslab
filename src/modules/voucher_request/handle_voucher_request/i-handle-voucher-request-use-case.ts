import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import { SuccessMessage } from "../../../utils/types"

export type HandleVoucherRequestArgs = {
  reason?: string
  status: "accepted" | "denied"
  voucherRequestId: string
}

export type HandleVoucherRequestResult = Either<
  VoucherRequestHandled | VoucherRequestNotFound,
  SuccessMessage
>

export interface IHandleVoucherRequestUseCase {
  execute(args: HandleVoucherRequestArgs): Promise<HandleVoucherRequestResult>
}

type VoucherRequestHandled = {
  code: "voucher_request_handled"
  message: string
  status: HttpStatus.BAD_REQUEST
}

type VoucherRequestNotFound = {
  code: "voucher_request_not_found"
  message: string
  status: HttpStatus.NOT_FOUND
}
