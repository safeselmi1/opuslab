import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { EventAttendee } from "./event-attendee.domain"
import { EventAttendeeDTO } from "./event-attendee.dto"

@Injectable()
export class EventAttendeeMapper
  implements IMapper<EventAttendee, EventAttendeeDTO>
{
  toDomain(raw: any): EventAttendee {
    return new EventAttendee(
      raw._id.toString(),
      raw.event.toString(),
      raw.attendee.toString(),
      raw.role,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt ? new Date(raw.deletedAt) : undefined,
    )
  }

  toDTO(domain: EventAttendee): EventAttendeeDTO {
    return new EventAttendeeDTO(
      domain.eventAttendeeId,
      domain.eventId,
      domain.attendee,
      domain.role,
      domain.createdAt,
      domain.updatedAt,
      domain.deletedAt,
    )
  }

  toPersistence(domain: EventAttendee) {
    return {
      _id: new Types.ObjectId(domain.eventAttendeeId),
      attendee: new Types.ObjectId(domain.attendee),
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      event: new Types.ObjectId(domain.eventId),
      role: domain.role,
      updatedAt: domain.updatedAt,
    }
  }
}
