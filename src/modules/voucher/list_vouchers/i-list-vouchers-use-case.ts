import { Either } from "../../../utils/either"
import { VoucherDTO } from "../config/voucher.dto"

export interface IListVouchersUseCase {
  execute(): Promise<ListVouchersResult>
}

export type ListVouchersResult = Either<never, Array<VoucherDTO>>
