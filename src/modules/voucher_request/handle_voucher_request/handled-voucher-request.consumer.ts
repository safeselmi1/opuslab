import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"
import * as moment from "moment"

import { Jobs, Queues, Repos, Services } from "../../../utils/constants"
import { generateTimestampCode } from "../../../utils/generate-timestamp-code"
import { MailService } from "../../mail/mail.services"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { IVoucherRepo } from "../../voucher/config/i-voucher.repo"
import { IVoucherRequestRepo } from "../config/i-voucher-request.repo"
import { NewHandledVoucherRequestArgs } from "./handled-voucher-request.event"

@Processor(Queues.handledVoucherRequest)
export class HandledVoucherRequestConsumer {
  constructor(
    @Inject(Services.mail) private readonly mailService: MailService,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.voucher) private readonly voucherRepo: IVoucherRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.voucherRequest)
    private readonly voucherRequestRepo: IVoucherRequestRepo,
  ) {}

  @Process(Jobs.newHandledVoucherRequest)
  async newHandledVoucherRequest({ data }: Job<NewHandledVoucherRequestArgs>) {
    const existingVoucherRequest = await this.voucherRequestRepo.getById(
      data.voucherRequestId,
    )

    if (!existingVoucherRequest) return

    const existingStudent = await this.userRepo.getById(
      existingVoucherRequest.student,
    )

    if (!existingStudent) return

    const paths: Array<string> = []
    for (const path of existingVoucherRequest.paths) {
      const existingPath = await this.pathRepo.getById({
        language: existingStudent.preferredLanguage,
        pathId: path,
      })

      if (existingPath) paths.push(existingPath.label[0].content)
    }

    if (existingVoucherRequest.status === "denied") {
      await this.mailService.sendEmail({
        subject: "Voucher request denied",
        text: `Hello ${existingStudent.fullName} sadly we denied your voucher request for the following paths: 
        ${paths.map((path) => "- " + path + "\n")}
        For the following reason:
        ${existingVoucherRequest.reason}`,
        to: existingStudent.email,
      })

      return
    }

    const voucherCode = generateTimestampCode()
    const expiresIn = moment().add(process.env.VOUCHER_EXPIRATION_DAYS, "days")

    await this.voucherRepo.save({
      code: voucherCode,
      createdAt: new Date(),
      deleteAt: undefined,
      expiresIn: expiresIn.toDate(),
      paths: existingVoucherRequest.paths,
      student: existingVoucherRequest.student,
    })

    await this.mailService.sendEmail({
      subject: "voucher request accepted",
      text: `Hello ${existingStudent.fullName}  your voucher request has been accepted successfully!
      this is your voucher code '${voucherCode}' which will expire in ${expiresIn.calendar()} 
      This voucher gives you access to the following paths:
        ${paths.map((path) => "- " + path + "\n")}
        `,
      to: existingStudent.email,
    })
  }
}
