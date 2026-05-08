import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"

import { IMapper } from "../../../common/mapper"
import { Event } from "./event.domain"
import { EventDTO } from "./event.dto"

@Injectable()
export class EventMapper implements IMapper<Event, EventDTO> {
  toDomain(raw: any): Event {
    return new Event(
      raw._id.toString(),
      raw.cohort.toString(),
      raw.title,
      raw.conferenceURL,
      new Date(raw.startDate),
      new Date(raw.endDate),
      raw.status,
      raw.googleEventId,
      raw.deletedAt ? new Date(raw.deletedAt) : undefined,
      raw.createdAt ? new Date(raw.createdAt) : undefined,
      raw.updatedAt ? new Date(raw.updatedAt) : undefined,
    )
  }

  toDTO(domain: Event): EventDTO {
    return new EventDTO(
      domain.eventId,
      domain.cohort,
      domain.title,
      domain.conferenceURL,
      domain.startDate,
      domain.endDate,
      domain.status,
      domain.googleEventId,
      domain.deletedAt,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Event) {
    return {
      _id: new Types.ObjectId(domain.eventId),
      cohort: new Types.ObjectId(domain.cohort),
      conferenceURL: domain.conferenceURL,
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      endDate: domain.endDate,
      googleEventId: domain.googleEventId,
      startDate: domain.startDate,
      status: domain.status,
      title: domain.title,
      updatedAt: domain.updatedAt,
    }
  }
}
