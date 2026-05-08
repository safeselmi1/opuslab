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
} from "src/utils/constants"
import { generateRandomCode } from "src/utils/random-code"

import { ICacheRepo } from "../../cache/i-cache.repo"
import { IMailService } from "../../mail/i-mail.services"
import { IUserRepo } from "../config/i-user.repo"
import { NewUserExistArgs } from "./new-user-exist.event"

@Processor(Queues.newUserExist)
export class NewUserExistConsumer {
  constructor(
    @Inject(Services.mail) private readonly mailService: IMailService,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.cache) private readonly confirmEmailCache: ICacheRepo<string>,
  ) {}

  @Process(Jobs.newUserExist)
  async newUserExist({ data }: Job<NewUserExistArgs>) {
    const verifyEmailExpirationMinutes = Number(
      process.env.VERIFY_EMAIL_EXPIRATION_MINUTES,
    )

    const verifyEmailExpirationSeconds = verifyEmailExpirationMinutes * 60

    const existingUser = await this.userRepo.getById(data.userId)
    if (!existingUser) return

    const confirmationCode = generateRandomCode(5)
    const expiresIn = moment().add(verifyEmailExpirationMinutes, "m")

    await this.mailService.sendEmail({
      subject: "account created",
      text: `congratulations ${existingUser.fullName} 
        your account is created successfully. To continue using 
        the platform you must first confirm your email using this code
        '${confirmationCode}' that will expire in ${expiresIn.calendar()}.`,
      to: existingUser.email,
    })

    const key = `${confirmEmailKey}_${data.userId}`
    const element = `${verifyEmailExpirationSeconds}-${confirmationCode}`
    await this.confirmEmailCache.push(key, element)
  }
}
