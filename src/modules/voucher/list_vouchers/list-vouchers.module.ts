import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { VoucherModule } from "../voucher.module"
import { ListVouchersController } from "./list-vouchers.controller"
import { ListVouchersUseCase } from "./list-vouchers-use-case"

@Module({
  controllers: [ListVouchersController],
  imports: [AccessModule, UserModule, VoucherModule],
  providers: [
    {
      provide: UseCases.listVouchers,
      useClass: ListVouchersUseCase,
    },
  ],
})
export class ListVouchersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListVouchersController)
  }
}
