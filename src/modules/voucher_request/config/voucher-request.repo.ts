import { Inject } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { VoucherRequestDocument } from "../../../../database/mongo/models/voucher-request"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { IVoucherRequestRepo } from "./i-voucher-request.repo"
import { VoucherRequest } from "./voucher-request.domain"
import { VoucherRequestDTO } from "./voucher-request.dto"

export class VoucherRequestRepo implements IVoucherRequestRepo {
  constructor(
    @InjectModel(Models.voucherRequests)
    private readonly voucherRequestModel: Model<VoucherRequestDocument>,
    @Inject(Mappers.voucherRequest)
    private readonly voucherRequestMapper: IMapper<
      VoucherRequest,
      VoucherRequestDTO
    >,
  ) {}

  async getById(voucherRequestId: string): Promise<null | VoucherRequest> {
    const existingVoucherRequest = await this.voucherRequestModel.findOne({
      _id: new Types.ObjectId(voucherRequestId),
    })

    return existingVoucherRequest
      ? this.voucherRequestMapper.toDomain(existingVoucherRequest)
      : null
  }

  async list(status?: string): Promise<Array<VoucherRequest>> {
    let query = this.voucherRequestModel.find()

    if (status) query = query.find({ status })

    const voucherRequests = await query.exec()
    return voucherRequests.map((voucherRequest) =>
      this.voucherRequestMapper.toDomain(voucherRequest),
    )
  }

  async save(voucherRequest: VoucherRequest): Promise<void> {
    await this.voucherRequestModel.findOneAndUpdate(
      new Types.ObjectId(voucherRequest.voucherRequestId),
      formatPersistence(
        this.voucherRequestMapper.toPersistence(voucherRequest),
      ),
      { new: true, upsert: true },
    )
  }
}
