import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import * as moment from "moment"

import {
  confirmEmailKey,
  Jobs,
  Queues,
  Repos,
  Services,
} from "../../../utils/constants"
import { ICacheRepo } from "../../cache/i-cache.repo"
import { IMailService } from "../../mail/i-mail.services"
import { IUserRepo } from "../../user/config/i-user.repo"
import { RequestConfirmArgs } from "./request-confirm.event"

@Processor(Queues.requestConfirm)
export class RequestConfirmConsumer {
  constructor(
    @Inject(Services.mail) private readonly mailService: IMailService,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.cache) private readonly confirmEmailCache: ICacheRepo<string>,
  ) {}

  @Process(Jobs.requestConfirm)
  async newConfirmEmailRequest({ data }: Job<RequestConfirmArgs>) {
    const existingUser = await this.userRepo.getById(data.userId)
    if (!existingUser) return

    await this.mailService.sendEmail({
      subject: "email confirmation code",
      text: `Hello ${existingUser.fullName} you can confirm your 
      email using this code '${data.confirmationCode}' that will 
      expire in ${moment(data.expiresIn).calendar()}.`,
      to: existingUser.email,
    })

    const key = `${confirmEmailKey}_${data.userId}`
    const element = `${Math.floor(data.expiresIn.valueOf() / 1000)}-${data.confirmationCode}`
    await this.confirmEmailCache.push(key, element)
  }
}
