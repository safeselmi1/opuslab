import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import { Events, Jobs, Queues, Repos, Services } from "src/utils/constants"

import { IMailService } from "../../mail/i-mail.services"
import { IUserRepo } from "../../user/config/i-user.repo"
import { INewUserExistEvent } from "../../user/new_user_exist/new-user-exist.event"
import { NewUserCreated } from "./user-created.event"

@Processor(Queues.userCreated)
export class UserCreatedConsumer {
  constructor(
    @Inject(Events.newUserExist)
    private readonly newUserExistEvent: INewUserExistEvent,
    @Inject(Services.mail) private readonly mailService: IMailService,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
  ) {}

  @Process(Jobs.newUserCreated)
  async newUserCreated({ data }: Job<NewUserCreated>) {
    const user = await this.userRepo.getById(data.userId)
    if (!user) return

    await this.mailService.sendEmail({
      subject: "opus account created",
      text: `congratulations ${user.fullName} your account is created successfully. 
      These are your credentials 'email: ${user.email}; password: ${data.password}'`,
      to: user.email,
    })

    await this.newUserExistEvent.newUserExist({ userId: data.userId })
  }
}
