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
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { ISubmitVoucherUseCase } from "./i-submit-voucher-use-case"
import { SubmitVoucherArgs } from "./submit-voucher-args"

@Controller(Routes.vouchers)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class SubmitVoucherController {
  constructor(
    @Inject(UseCases.submitVoucher)
    private readonly submitVoucherUseCase: ISubmitVoucherUseCase,
  ) {}

  @Post(Routes.submit)
  async generateVoucher(
    @Body() args: SubmitVoucherArgs,
    @Body("userId", ValidateMongoId) studentId: string,
    @Res() res: Response,
  ) {
    const submittedVoucher = await this.submitVoucherUseCase.execute({
      ...args,
      studentId,
    })

    if (submittedVoucher.isLeft()) {
      const { code, message, status } = submittedVoucher.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(submittedVoucher.value)
  }
}
