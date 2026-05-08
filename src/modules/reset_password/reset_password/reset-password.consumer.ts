import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import { Jobs, Queues, Repos, Services } from "src/utils/constants"

import { IWhiteListRepo } from "../../access/i-white-list.repo"
import { IMailService } from "../../mail/i-mail.services"
import { IUserRepo } from "../../user/config/i-user.repo"
import { NewPasswordUpdatedArgs } from "./reset-password.event"

@Processor(Queues.resetPassword)
export class ResetPasswordConsumer {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.whiteList) private readonly whiteListRepo: IWhiteListRepo,
    @Inject(Services.mail) private readonly mailService: IMailService,
  ) {}

  @Process(Jobs.newResetPasswordRequest)
  async newPasswordUpdated({ data }: Job<NewPasswordUpdatedArgs>) {
    const existingUser = await this.userRepo.getById(data.userId)
    if (!existingUser) return null

    await this.mailService.sendEmail({
      subject: "password updated",
      text: `Hello ${existingUser.fullName} your password is being
      change. you are being logged out from all the devices shortly`,
      to: existingUser.email,
    })

    await this.whiteListRepo.clear(data.userId)
  }
}
