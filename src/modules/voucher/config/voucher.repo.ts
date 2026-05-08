import { Inject, Injectable } from "@nestjs/common/decorators/core"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { VoucherDocument } from "../../../../database/mongo/models/voucher"
import { formatPersistence } from "../../../utils/format-persistence"
import { GetVoucherArgs, IVoucherRepo } from "./i-voucher.repo"
import { Voucher } from "./voucher.domain"
import { VoucherDTO } from "./voucher.dto"

@Injectable()
export class VoucherRepo implements IVoucherRepo {
  constructor(
    @InjectModel(Models.vouchers)
    private readonly studentVoucherModel: Model<VoucherDocument>,
    @Inject(Mappers.voucher)
    private voucherMapper: IMapper<Voucher, VoucherDTO>,
  ) {}

  async get(args: GetVoucherArgs): Promise<null | Voucher> {
    const existingVoucher = await this.studentVoucherModel.findOne({
      code: args.code,
      student: new Types.ObjectId(args.studentId),
    })

    return existingVoucher ? this.voucherMapper.toDomain(existingVoucher) : null
  }

  async list(): Promise<Array<Voucher>> {
    const vouchers = await this.studentVoucherModel.find()
    return vouchers.map((voucher) => this.voucherMapper.toDomain(voucher))
  }

  async save(args: Voucher): Promise<Voucher> {
    const savedVoucher = await this.studentVoucherModel.findOneAndUpdate(
      {
        code: args.code,
        paths: { $all: args.paths.map((path) => new Types.ObjectId(path)) },
        student: new Types.ObjectId(args.student),
      },
      formatPersistence(this.voucherMapper.toPersistence(args)),
      { new: true, upsert: true },
    )

    return this.voucherMapper.toDomain(savedVoucher)
  }
}
