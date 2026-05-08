import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { HandleVoucherRequestArgs } from "./handle-voucher-request-args"
import { IHandleVoucherRequestUseCase } from "./i-handle-voucher-request-use-case"

@Controller(Routes.vouchers)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.sales))
export class HandleVoucherRequestController {
  constructor(
    @Inject(UseCases.handleVoucherRequest)
    private readonly handleVoucherRequestUseCase: IHandleVoucherRequestUseCase,
  ) {}

  @Post(`${Routes.requests}/:voucherRequestId`)
  async handleVoucherRequest(
    @Body() args: HandleVoucherRequestArgs,
    @Param("voucherRequestId", ValidateMongoId) voucherRequestId: string,
  ) {
    const voucherRequest = await this.handleVoucherRequestUseCase.execute({
      ...args,
      voucherRequestId,
    })

    if (voucherRequest.isLeft()) {
      const { code, message, status } = voucherRequest.error
      throw new HttpException({ code, message }, status)
    }

    return voucherRequest.value
  }
}
