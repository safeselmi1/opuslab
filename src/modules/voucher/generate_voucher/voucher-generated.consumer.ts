import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common/decorators/core"
import { Job } from "bull"
import * as moment from "moment"
import { Jobs, Queues, Repos, Services } from "src/utils/constants"

import { IMailService } from "../../mail/i-mail.services"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { NewVoucherGeneratedArgs } from "./voucher-generated.event"

@Processor(Queues.voucherGenerated)
export class VoucherGeneratedConsumer {
  constructor(
    @Inject(Services.mail) private readonly mailService: IMailService,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
  ) {}

  @Process(Jobs.newVoucherGenerated)
  async newVoucherGenerated({ data }: Job<NewVoucherGeneratedArgs>) {
    const existingStudent = await this.userRepo.getById(data.studentId)
    if (!existingStudent) return

    const paths: Array<string> = []
    for (const path of data.paths) {
      const existingPath = await this.pathRepo.getById({
        language: existingStudent.preferredLanguage,
        pathId: path,
      })

      if (existingPath) paths.push(existingPath.label[0].content)
    }

    await this.mailService.sendEmail({
      subject: "voucher code to access course generated",
      text: `Hello ${existingStudent.fullName} this is your voucher code 
        '${data.code}' which will expire in ${moment(data.expiresIn).calendar()} 
        This voucher gives you access to the following paths:
        ${paths.map((path) => "- " + path + "\n").join("")}`,
      to: existingStudent.email,
    })
  }
}
