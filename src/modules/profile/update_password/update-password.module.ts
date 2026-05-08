import { BullModule } from "@nestjs/bull"
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { Hash } from "../../../providers/hashing"
import { Events, Providers, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { MailModule } from "../../mail/mail.module"
import { UserModule } from "../../user/user.module"
import { PasswordUpdatedConsumer } from "./password-updated.consumer"
import { PasswordUpdatedEvent } from "./password-updated-event"
import { UpdatePasswordController } from "./update-password.controller"
import { UpdatePasswordUseCase } from "./update-password-use-case"

const passwordUpdatedQueue = BullModule.registerQueue({
  name: Queues.passwordUpdated,
})

@Module({
  controllers: [UpdatePasswordController],
  imports: [passwordUpdatedQueue, AccessModule, UserModule, MailModule],
  providers: [
    { provide: Providers.hash, useClass: Hash },
    { provide: UseCases.updatePassword, useClass: UpdatePasswordUseCase },
    { provide: Events.passwordUpdated, useClass: PasswordUpdatedEvent },
    { provide: Queues.passwordUpdated, useClass: PasswordUpdatedConsumer },
  ],
})
export class UpdatePasswordModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdatePasswordController)
  }
}
