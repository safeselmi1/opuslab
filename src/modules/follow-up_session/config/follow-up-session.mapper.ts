import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { FollowUpSession } from "./follow-up-session.domain"
import { FollowUpSessionDTO } from "./follow-up-session.dto"

@Injectable()
export class FollowUpSessionMapper
  implements IMapper<FollowUpSession, FollowUpSessionDTO>
{
  toDomain(raw: any): FollowUpSession {
    return new FollowUpSession(
      raw._id.toString(),
      raw.cohort.toString(),
      raw.event.toString(),
      raw.title,
      raw.status,
      new Date(raw.startDate),
      new Date(raw.endDate),
      new Date(raw.updatedAt),
      new Date(raw.createdAt),
      raw.material?.toString(),
      raw.deletedAt ? new Date(raw.deletedAt) : undefined,
    )
  }

  toDTO(domain: FollowUpSession): FollowUpSessionDTO {
    return new FollowUpSessionDTO(
      domain.followUpSessionId,
      domain.cohort,
      domain.event,
      domain.title,
      domain.status,
      domain.startDate,
      domain.endDate,
      domain.updatedAt,
      domain.createdAt,
      domain.material,
      domain.deletedAt,
    )
  }

  toPersistence(domain: FollowUpSession) {
    return {
      _id: new Types.ObjectId(domain.followUpSessionId),
      cohort: new Types.ObjectId(domain.cohort),
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      endDate: domain.endDate,
      event: new Types.ObjectId(domain.event),
      material: domain.material
        ? new Types.ObjectId(domain.material)
        : undefined,
      startDate: domain.startDate,
      status: domain.status,
      title: domain.title,
      updatedAt: domain.updatedAt,
    }
  }
}
