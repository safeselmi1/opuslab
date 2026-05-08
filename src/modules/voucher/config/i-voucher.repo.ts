import { Voucher } from "./voucher.domain"

export type GetVoucherArgs = {
  code: string
  studentId: string
}

export interface IVoucherRepo {
  get(args: GetVoucherArgs): Promise<null | Voucher>
  list(): Promise<Array<Voucher>>
  save(args: Voucher): Promise<Voucher>
}
