import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IRequestVoucherUseCase } from "./i-request-voucher-use-case"
import { RequestVoucherArgs } from "./request-voucher-args"

@Controller(Routes.vouchers)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class RequestVoucherController {
  constructor(
    @Inject(UseCases.requestVoucher)
    private readonly requestVoucherUseCase: IRequestVoucherUseCase,
  ) {}

  @Post(Routes.requests)
  async requestVoucher(
    @Body() args: RequestVoucherArgs,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() response: Response,
  ) {
    const voucherRequest = await this.requestVoucherUseCase.execute({
      ...args,
      studentId,
    })

    if (voucherRequest.isLeft()) {
      const { code, message, status } = voucherRequest.error
      throw new HttpException({ code, message }, status)
    }

    return response.status(HttpStatus.CREATED).json(voucherRequest.value)
  }
}
