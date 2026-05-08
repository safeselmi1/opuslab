import { Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListVoucherRequestsUseCase } from "./i-list-voucher-requests-use-case"
import { ListVoucherRequestsQuery } from "./list-voucher-requests-query"

@Controller(Routes.vouchers)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.sales))
export class ListVoucherRequestsController {
  constructor(
    @Inject(UseCases.listVoucherRequests)
    private readonly listVoucherRequestsUseCase: IListVoucherRequestsUseCase,
  ) {}

  @Get(Routes.requests)
  async listVoucherRequests(@Query() query: ListVoucherRequestsQuery) {
    const voucherRequests = await this.listVoucherRequestsUseCase.execute(query)
    if (voucherRequests.isRight())
      return { voucherRequests: voucherRequests.value }
  }
}
