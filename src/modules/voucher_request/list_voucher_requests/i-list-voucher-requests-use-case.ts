import { Either } from "../../../utils/either"
import { VoucherRequestDTO } from "../config/voucher-request.dto"

export interface IListVoucherRequestsUseCase {
  execute(args: ListVoucherRequestArgs): Promise<ListVoucherRequestResult>
}

export type ListVoucherRequestArgs = {
  status?: "accepted" | "denied" | "pending"
}

export type ListVoucherRequestResult = Either<never, Array<VoucherRequestDTO>>
