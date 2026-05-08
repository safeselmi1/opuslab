import { BullModule } from "@nestjs/bull"
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { Events, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { MailModule } from "../../mail/mail.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { VoucherModule } from "../../voucher/voucher.module"
import { VoucherRequestModule } from "../voucher-request.module"
import { HandleVoucherRequestController } from "./handle-voucher-request.controller"
import { HandleVoucherRequestUseCase } from "./handle-voucher-request-use-case"
import { HandledVoucherRequestConsumer } from "./handled-voucher-request.consumer"
import { HandledVoucherRequestEvent } from "./handled-voucher-request.event"

const voucherRequestHandledQueue = BullModule.registerQueue({
  name: Queues.handledVoucherRequest,
})

@Module({
  controllers: [HandleVoucherRequestController],
  imports: [
    voucherRequestHandledQueue,
    AccessModule,
    UserModule,
    VoucherRequestModule,
    VoucherModule,
    PathModule,
    MailModule,
  ],
  providers: [
    {
      provide: UseCases.handleVoucherRequest,
      useClass: HandleVoucherRequestUseCase,
    },
    {
      provide: Events.handledVoucherRequest,
      useClass: HandledVoucherRequestEvent,
    },
    {
      provide: Queues.handledVoucherRequest,
      useClass: HandledVoucherRequestConsumer,
    },
  ],
})
export class HandleVoucherRequestModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(HandleVoucherRequestController)
  }
}
