import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

export interface IResetPasswordEvent {
  newPasswordUpdated(args: NewPasswordUpdatedArgs): Promise<void>
}

export type NewPasswordUpdatedArgs = {
  userId: string
}

@Injectable()
export class ResetPasswordEvent implements IResetPasswordEvent {
  constructor(
    @InjectQueue(Queues.resetPassword)
    private readonly resetPasswordQueue: Queue,
  ) {}

  async newPasswordUpdated(args: NewPasswordUpdatedArgs): Promise<void> {
    await this.resetPasswordQueue.add(Jobs.newPasswordUpdated, args)
  }
}
