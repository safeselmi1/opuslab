import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CacheModule } from "../../cache/cache.module"
import { MailModule } from "../../mail/mail.module"
import { UserModule } from "../../user/user.module"
import { RequestResetPasswordConsumer } from "./request-reset-password.consumer"
import { RequestResetPasswordController } from "./request-reset-password.controller"
import { RequestResetPasswordEvent } from "./request-reset-password.event"
import { RequestResetPasswordUseCase } from "./request-reset-password-use-case"

const requestResetPasswordQueue = BullModule.registerQueue({
  name: Queues.requestResetPassword,
})

@Module({
  controllers: [RequestResetPasswordController],
  imports: [
    requestResetPasswordQueue,
    AccessModule,
    UserModule,
    CacheModule,
    MailModule,
  ],
  providers: [
    {
      provide: UseCases.requestResetPassword,
      useClass: RequestResetPasswordUseCase,
    },
    {
      provide: Events.requestResetPassword,
      useClass: RequestResetPasswordEvent,
    },
    {
      provide: Queues.requestResetPassword,
      useClass: RequestResetPasswordConsumer,
    },
  ],
})
export class RequestResetPasswordModule {}
