import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

export interface IRequestResetPasswordEvent {
  newResetPasswordRequest(args: NewResetPasswordRequestArgs): Promise<void>
}

export type NewResetPasswordRequestArgs = {
  code: number
  expiresIn: string
  userId: string
}

@Injectable()
export class RequestResetPasswordEvent implements IRequestResetPasswordEvent {
  constructor(
    @InjectQueue(Queues.requestResetPassword)
    private readonly resetPasswordQueue: Queue,
  ) {}

  async newResetPasswordRequest(
    args: NewResetPasswordRequestArgs,
  ): Promise<void> {
    await this.resetPasswordQueue.add(Jobs.newResetPasswordRequest, args)
  }
}
