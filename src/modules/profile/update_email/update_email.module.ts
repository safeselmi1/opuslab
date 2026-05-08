import { BullModule } from "@nestjs/bull"
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { Hash } from "../../../providers/hashing"
import { Events, Providers, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { MailModule } from "../../mail/mail.module"
import { UserModule } from "../../user/user.module"
import { EmailUpdatedConsumer } from "./email-updated.consumer"
import { EmailUpdatedEvent } from "./email-updated-event"
import { UpdateEmailController } from "./update-email.controller"
import { UpdateEmailUseCase } from "./update-email-use-case"

const emailUpdatedQueue = BullModule.registerQueue({
  name: Queues.emailUpdated,
})

@Module({
  controllers: [UpdateEmailController],
  imports: [emailUpdatedQueue, AccessModule, UserModule, MailModule],
  providers: [
    { provide: Providers.hash, useClass: Hash },
    { provide: UseCases.updateEmail, useClass: UpdateEmailUseCase },
    { provide: Events.emailUpdated, useClass: EmailUpdatedEvent },
    { provide: Queues.emailUpdated, useClass: EmailUpdatedConsumer },
  ],
})
export class UpdateEMailModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateEmailController)
  }
}
