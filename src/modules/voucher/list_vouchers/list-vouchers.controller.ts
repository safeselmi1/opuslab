import { Controller, Get, Inject, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListVouchersUseCase } from "./i-list-vouchers-use-case"

@Controller(Routes.vouchers)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.sales))
export class ListVouchersController {
  constructor(
    @Inject(UseCases.listVouchers)
    private readonly listVouchersUseCase: IListVouchersUseCase,
  ) {}

  @Get()
  async listVouchers() {
    const vouchers = await this.listVouchersUseCase.execute()
    if (vouchers.isRight()) return { vouchers: vouchers.value }
  }
}
