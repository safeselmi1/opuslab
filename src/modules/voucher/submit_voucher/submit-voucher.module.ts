import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { VoucherModule } from "../voucher.module"
import { SubmitVoucherController } from "./submit-voucher.controller"
import { SubmitVoucherUseCase } from "./submit-voucher-use-case"

@Module({
  controllers: [SubmitVoucherController],
  imports: [
    AccessModule,
    UserModule,
    PathModule,
    VoucherModule,
    EnrolledPathModule,
  ],
  providers: [
    { provide: UseCases.submitVoucher, useClass: SubmitVoucherUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class SubmitVoucherModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(SubmitVoucherController)
  }
}
