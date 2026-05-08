import { Module } from "@nestjs/common"
import { Services } from "src/utils/constants"

import { MailService } from "./mail.services"

@Module({
  exports: [{ provide: Services.mail, useClass: MailService }],
  providers: [{ provide: Services.mail, useClass: MailService }],
})
export class MailModule {}
