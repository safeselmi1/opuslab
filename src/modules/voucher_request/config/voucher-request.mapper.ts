import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { VoucherRequest } from "./voucher-request.domain"
import { VoucherRequestDTO } from "./voucher-request.dto"

export class VoucherRequestMapper
  implements IMapper<VoucherRequest, VoucherRequestDTO>
{
  toDomain(raw: any): VoucherRequest {
    return new VoucherRequest(
      raw._id.toString(),
      raw.student.toString(),
      raw.paths.map((path: any) => path.toString()),
      raw.status,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.reason,
    )
  }

  toDTO(domain: VoucherRequest): VoucherRequestDTO {
    return new VoucherRequestDTO(
      domain.voucherRequestId,
      domain.student,
      domain.paths,
      domain.status,
      domain.createdAt,
      domain.updatedAt,
      domain.reason,
    )
  }

  toPersistence(domain: VoucherRequest) {
    return {
      _id: new Types.ObjectId(domain.voucherRequestId),
      createdAt: domain.createdAt,
      paths: domain.paths.map((path) => new Types.ObjectId(path)),
      reason: domain.reason,
      status: domain.status,
      student: new Types.ObjectId(domain.student),
      updatedAt: domain.updatedAt,
    }
  }
}
