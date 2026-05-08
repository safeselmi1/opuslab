import { BullModule } from "@nestjs/bull"
import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { Events, Queues, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { MailModule } from "../../mail/mail.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { VoucherModule } from "../voucher.module"
import { GenerateVoucherController } from "./generate-voucher.controller"
import { GenerateVoucherUseCase } from "./generate-voucher-use-case"
import { VoucherGeneratedConsumer } from "./voucher-generated.consumer"
import { VoucherGeneratedEvent } from "./voucher-generated.event"

const voucherGeneratedQueue = BullModule.registerQueue({
  name: Queues.voucherGenerated,
})

@Module({
  controllers: [GenerateVoucherController],
  imports: [
    voucherGeneratedQueue,
    AccessModule,
    UserModule,
    PathModule,
    VoucherModule,
    EnrolledPathModule,
    MailModule,
  ],
  providers: [
    { provide: UseCases.generateVoucher, useClass: GenerateVoucherUseCase },
    { provide: Events.voucherGenerated, useClass: VoucherGeneratedEvent },
    { provide: Queues.voucherGenerated, useClass: VoucherGeneratedConsumer },
  ],
})
export class GenerateVoucherModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GenerateVoucherController)
  }
}
