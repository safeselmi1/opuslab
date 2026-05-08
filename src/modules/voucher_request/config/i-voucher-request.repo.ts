import { VoucherRequest } from "./voucher-request.domain"

export interface IVoucherRequestRepo {
  getById(voucherRequestId: string): Promise<null | VoucherRequest>
  list(status?: string): Promise<Array<VoucherRequest>>
  save(voucherRequest: VoucherRequest): Promise<void>
}
