import { Module } from "@nestjs/common/decorators/modules"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { VoucherSchema } from "../../../database/mongo/models/voucher"
import { VoucherMapper } from "./config/voucher.mapper"
import { VoucherRepo } from "./config/voucher.repo"

const voucherModel = MongooseModule.forFeature([
  { name: Models.vouchers, schema: VoucherSchema },
])

@Module({
  exports: [
    { provide: Mappers.voucher, useClass: VoucherMapper },
    { provide: Repos.voucher, useClass: VoucherRepo },
  ],
  imports: [voucherModel],
  providers: [
    { provide: Mappers.voucher, useClass: VoucherMapper },
    { provide: Repos.voucher, useClass: VoucherRepo },
  ],
})
export class VoucherModule {}
