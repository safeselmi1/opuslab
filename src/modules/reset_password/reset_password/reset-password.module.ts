import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Hash } from "../../../providers/hashing"
import { Events, Providers, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CacheModule } from "../../cache/cache.module"
import { MailModule } from "../../mail/mail.module"
import { UserModule } from "../../user/user.module"
import { ResetPasswordConsumer } from "./reset-password.consumer"
import { ResetPasswordController } from "./reset-password.controllers"
import { ResetPasswordEvent } from "./reset-password.event"
import { ResetPasswordUseCase } from "./reset-password-use-case"

const resetPasswordQueue = BullModule.registerQueue({
  name: Queues.resetPassword,
})

@Module({
  controllers: [ResetPasswordController],
  imports: [
    resetPasswordQueue,
    AccessModule,
    UserModule,
    CacheModule,
    MailModule,
    CacheModule,
  ],
  providers: [
    { provide: UseCases.resetPassword, useClass: ResetPasswordUseCase },
    { provide: Events.resetPassword, useClass: ResetPasswordEvent },
    { provide: Queues.resetPassword, useClass: ResetPasswordConsumer },
    { provide: Providers.hash, useClass: Hash },
  ],
})
export class ResetPasswordModule {}
