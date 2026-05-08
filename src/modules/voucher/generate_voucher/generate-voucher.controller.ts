import {
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  UseGuards,
} from "@nestjs/common"
import { Body, Post, Res } from "@nestjs/common/decorators/http"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { GenerateVoucherArgs } from "./generate-voucher-args"
import { IGenerateVoucherUseCase } from "./i-generate-voucher-use-case"

@Controller(Routes.vouchers)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.sales))
export class GenerateVoucherController {
  constructor(
    @Inject(UseCases.generateVoucher)
    private readonly generateVoucherUseCase: IGenerateVoucherUseCase,
  ) {}

  @Post(Routes.generate)
  async generateVoucher(
    @Body() args: GenerateVoucherArgs,
    @Res() res: Response,
  ) {
    const generatedVoucher = await this.generateVoucherUseCase.execute(args)

    if (generatedVoucher.isLeft()) {
      const { code, message, status } = generatedVoucher.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(generatedVoucher.value)
  }
}
