import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { VoucherRequestModule } from "../voucher-request.module"
import { ListVoucherRequestsController } from "./list-voucher-requests.controller"
import { ListVoucherRequestsUseCase } from "./list-voucher-requests-use-case"

@Module({
  controllers: [ListVoucherRequestsController],
  imports: [VoucherRequestModule, UserModule, AccessModule],
  providers: [
    {
      provide: UseCases.listVoucherRequests,
      useClass: ListVoucherRequestsUseCase,
    },
  ],
})
export class ListVoucherRequestsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListVoucherRequestsController)
  }
}
