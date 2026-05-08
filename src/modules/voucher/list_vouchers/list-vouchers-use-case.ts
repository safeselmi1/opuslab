import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { IVoucherRepo } from "../config/i-voucher.repo"
import { Voucher } from "../config/voucher.domain"
import { VoucherDTO } from "../config/voucher.dto"
import {
  IListVouchersUseCase,
  ListVouchersResult,
} from "./i-list-vouchers-use-case"

@Injectable()
export class ListVouchersUseCase implements IListVouchersUseCase {
  constructor(
    @Inject(Repos.voucher) private readonly voucherRepo: IVoucherRepo,
    @Inject(Mappers.voucher)
    private readonly voucherMapper: IMapper<Voucher, VoucherDTO>,
  ) {}

  async execute(): Promise<ListVouchersResult> {
    const vouchers = await this.voucherRepo.list()
    const mappedVouchers = vouchers.map((voucher) =>
      this.voucherMapper.toDTO(voucher),
    )

    return Right.create(mappedVouchers)
  }
}
