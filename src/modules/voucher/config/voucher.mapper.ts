import { Injectable } from "@nestjs/common/decorators/core"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Voucher } from "./voucher.domain"
import { VoucherDTO } from "./voucher.dto"

@Injectable()
export class VoucherMapper implements IMapper<Voucher, VoucherDTO> {
  toDomain(raw: any): Voucher {
    return new Voucher(
      raw.paths.map((path: any) => path.toString()),
      raw.student.toString(),
      raw.code,
      new Date(raw.expiresIn),
      new Date(raw.createdAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Voucher): VoucherDTO {
    return new VoucherDTO(
      domain.paths,
      domain.student,
      domain.code,
      domain.expiresIn,
      domain.createdAt,
    )
  }

  toPersistence(domain: Voucher) {
    return {
      code: domain.code,
      createdAt: domain.createdAt,
      expiresIn: domain.expiresIn,
      paths: domain.paths.map((path) => new Types.ObjectId(path)),
      student: new Types.ObjectId(domain.student),
    }
  }
}
