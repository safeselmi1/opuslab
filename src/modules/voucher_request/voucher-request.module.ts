import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { VoucherRequestSchema } from "../../../database/mongo/models/voucher-request"
import { Mappers, Models, Repos } from "../../utils/constants"
import { VoucherRequestMapper } from "./config/voucher-request.mapper"
import { VoucherRequestRepo } from "./config/voucher-request.repo"

const voucherRequestModel = MongooseModule.forFeature([
  { name: Models.voucherRequests, schema: VoucherRequestSchema },
])

@Module({
  exports: [
    { provide: Repos.voucherRequest, useClass: VoucherRequestRepo },
    { provide: Mappers.voucherRequest, useClass: VoucherRequestMapper },
  ],
  imports: [voucherRequestModel],
  providers: [
    { provide: Repos.voucherRequest, useClass: VoucherRequestRepo },
    { provide: Mappers.voucherRequest, useClass: VoucherRequestMapper },
  ],
})
export class VoucherRequestModule {}
