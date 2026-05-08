import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common/decorators/core"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IVoucherGeneratedEvent {
  newVoucherGenerated(args: NewVoucherGeneratedArgs): Promise<void>
}

export type NewVoucherGeneratedArgs = {
  code: string
  expiresIn: number
  paths: Array<string>
  studentId: string
}

@Injectable()
export class VoucherGeneratedEvent implements IVoucherGeneratedEvent {
  constructor(
    @InjectQueue(Queues.voucherGenerated)
    private readonly voucherGeneratedQueue: Queue,
  ) {}

  async newVoucherGenerated(args: NewVoucherGeneratedArgs): Promise<void> {
    await this.voucherGeneratedQueue.add(Jobs.newVoucherGenerated, args)
  }
}
