import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { IVoucherRequestRepo } from "../config/i-voucher-request.repo"
import { VoucherRequest } from "../config/voucher-request.domain"
import { VoucherRequestDTO } from "../config/voucher-request.dto"
import {
  IListVoucherRequestsUseCase,
  ListVoucherRequestArgs,
  ListVoucherRequestResult,
} from "./i-list-voucher-requests-use-case"

@Injectable()
export class ListVoucherRequestsUseCase implements IListVoucherRequestsUseCase {
  constructor(
    @Inject(Repos.voucherRequest)
    private voucherRequestRepo: IVoucherRequestRepo,
    @Inject(Mappers.voucherRequest)
    private readonly voucherRequestMapper: IMapper<
      VoucherRequest,
      VoucherRequestDTO
    >,
  ) {}

  async execute(
    args: ListVoucherRequestArgs,
  ): Promise<ListVoucherRequestResult> {
    const voucherRequests = await this.voucherRequestRepo.list(args.status)
    const mappedVoucherRequests = voucherRequests.map((voucherRequest) =>
      this.voucherRequestMapper.toDTO(voucherRequest),
    )

    return Right.create(mappedVoucherRequests)
  }
}
