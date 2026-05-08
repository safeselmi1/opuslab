import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

export interface IUserCreatedEvent {
  newUserCreated(args: NewUserCreated): Promise<void>
}

export type NewUserCreated = {
  password: string
  userId: string
}

@Injectable()
export class UserCreatedEvent implements IUserCreatedEvent {
  constructor(
    @InjectQueue(Queues.userCreated)
    private readonly adminQueue: Queue,
  ) {}

  async newUserCreated(args: NewUserCreated): Promise<void> {
    await this.adminQueue.add(Jobs.newUserCreated, args)
  }
}
