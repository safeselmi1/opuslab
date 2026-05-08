import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IVoucherRequestRepo } from "../config/i-voucher-request.repo"
import { IHandledVoucherRequestEvent } from "./handled-voucher-request.event"
import {
  HandleVoucherRequestArgs,
  HandleVoucherRequestResult,
  IHandleVoucherRequestUseCase,
} from "./i-handle-voucher-request-use-case"

@Injectable()
export class HandleVoucherRequestUseCase
  implements IHandleVoucherRequestUseCase
{
  constructor(
    @Inject(Repos.voucherRequest)
    private readonly voucherRequestRepo: IVoucherRequestRepo,
    @Inject(Events.handledVoucherRequest)
    private readonly handledVoucherRequestEvent: IHandledVoucherRequestEvent,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: HandleVoucherRequestArgs,
  ): Promise<HandleVoucherRequestResult> {
    const existingVoucherRequest = await this.voucherRequestRepo.getById(
      args.voucherRequestId,
    )

    if (!existingVoucherRequest)
      return Left.create({
        code: "voucher_request_not_found" as const,
        message: await this.translator.t(
          "common.errors.voucher_request_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    if (existingVoucherRequest.status !== "pending")
      return Left.create({
        code: "voucher_request_handled" as const,
        message: await this.translator.t(
          "common.errors.voucher_request_already_handled",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    await this.voucherRequestRepo.save({
      ...existingVoucherRequest,
      reason: args.reason,
      status: args.status,
      updatedAt: new Date(),
    })

    await this.handledVoucherRequestEvent.newHandledVoucherRequest({
      voucherRequestId: args.voucherRequestId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.voucher_request_handled_successfully",
      ),
      payload: { voucherRequestId: args.voucherRequestId },
    })
  }
}
