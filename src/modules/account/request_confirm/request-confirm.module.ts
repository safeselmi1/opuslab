import { BullModule } from "@nestjs/bull"
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { Events, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CacheModule } from "../../cache/cache.module"
import { MailModule } from "../../mail/mail.module"
import { UserModule } from "../../user/user.module"
import { RequestConfirmConsumer } from "./request-confirm.consumer"
import { RequestConfirmController } from "./request-confirm.controller"
import { RequestConfirmEvent } from "./request-confirm.event"
import { RequestConfirmUseCase } from "./request-confirm-use-case"

const requestConfirmQueue = BullModule.registerQueue({
  name: Queues.requestConfirm,
})

@Module({
  controllers: [RequestConfirmController],
  imports: [
    requestConfirmQueue,
    AccessModule,
    UserModule,
    MailModule,
    CacheModule,
  ],
  providers: [
    { provide: UseCases.requestConfirm, useClass: RequestConfirmUseCase },
    { provide: Events.requestConfirm, useClass: RequestConfirmEvent },
    { provide: Queues.requestConfirm, useClass: RequestConfirmConsumer },
  ],
})
export class RequestConfirmModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(RequestConfirmController)
  }
}
