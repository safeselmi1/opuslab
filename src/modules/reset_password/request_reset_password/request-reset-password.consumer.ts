import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import { Jobs, Queues, Repos, Services } from "src/utils/constants"

import { IMailService } from "../../mail/i-mail.services"
import { IUserRepo } from "../../user/config/i-user.repo"
import { NewResetPasswordRequestArgs } from "./request-reset-password.event"

@Processor(Queues.requestResetPassword)
export class RequestResetPasswordConsumer {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Services.mail) private readonly mailService: IMailService,
  ) {}

  @Process(Jobs.newResetPasswordRequest)
  async newResetPasswordRequest({ data }: Job<NewResetPasswordRequestArgs>) {
    const existingUser = await this.userRepo.getById(data.userId)
    if (!existingUser) return null

    await this.mailService.sendEmail({
      subject: "reset password code",
      text: `Hello ${existingUser.fullName} to reset your 
      password using this code '${data.code}' that will expire in ${data.expiresIn}.`,
      to: existingUser.email,
    })
  }
}
