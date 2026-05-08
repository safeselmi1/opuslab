import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IHandledVoucherRequestEvent {
  newHandledVoucherRequest(args: NewHandledVoucherRequestArgs): Promise<void>
}

export type NewHandledVoucherRequestArgs = { voucherRequestId: string }

@Injectable()
export class HandledVoucherRequestEvent implements IHandledVoucherRequestEvent {
  constructor(
    @InjectQueue(Queues.handledVoucherRequest)
    private readonly handledVoucherRequestQueue: Queue,
  ) {}

  async newHandledVoucherRequest(
    args: NewHandledVoucherRequestArgs,
  ): Promise<void> {
    await this.handledVoucherRequestQueue.add(
      Jobs.newHandledVoucherRequest,
      args,
    )
  }
}
