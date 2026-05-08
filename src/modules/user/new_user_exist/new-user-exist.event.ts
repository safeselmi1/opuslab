import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"
import { Jobs, Queues } from "src/utils/constants"

export interface INewUserExistEvent {
  newUserExist(args: NewUserExistArgs): Promise<void>
}
export type NewUserExistArgs = { userId: string }

@Injectable()
export class NewUserExistEvent implements INewUserExistEvent {
  constructor(
    @InjectQueue(Queues.newUserExist)
    private readonly newUserExistQueue: Queue,
  ) {}

  async newUserExist(args: NewUserExistArgs): Promise<void> {
    await this.newUserExistQueue.add(Jobs.newUserExist, args)
  }
}
