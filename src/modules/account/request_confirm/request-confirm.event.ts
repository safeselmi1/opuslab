import { InjectQueue } from "@nestjs/bull"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IRequestConfirmEvent {
  newConfirmEmailRequest(args: RequestConfirmArgs): Promise<void>
}

export type RequestConfirmArgs = {
  confirmationCode: number
  expiresIn: number
  userId: string
}

export class RequestConfirmEvent implements IRequestConfirmEvent {
  constructor(
    @InjectQueue(Queues.requestConfirm)
    private readonly requestConfirmTopic: Queue,
  ) {}

  async newConfirmEmailRequest(args: RequestConfirmArgs): Promise<void> {
    await this.requestConfirmTopic.add(Jobs.requestConfirm, args)
  }
}
