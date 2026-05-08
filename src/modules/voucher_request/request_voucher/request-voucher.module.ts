import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { VoucherRequestModule } from "../voucher-request.module"
import { RequestVoucherController } from "./request-voucher.controller"
import { RequestVoucherUseCase } from "./request-voucher-use-case"

@Module({
  controllers: [RequestVoucherController],
  imports: [
    UserModule,
    AccessModule,
    VoucherRequestModule,
    PathModule,
    EnrolledPathModule,
  ],
  providers: [
    {
      provide: UseCases.requestVoucher,
      useClass: RequestVoucherUseCase,
    },
  ],
})
export class RequestVoucherModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(RequestVoucherController)
  }
}
