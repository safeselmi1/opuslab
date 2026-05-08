import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"

import { EventAttendeeDocument } from "../../../../database/mongo/models/event-attendee"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { EventAttendee } from "./event-attendee.domain"
import { EventAttendeeDTO } from "./event-attendee.dto"
import { IEventAttendeeRepo } from "./i-event-attendee.repo"

@Injectable()
export class EventAttendeeRepo implements IEventAttendeeRepo {
  constructor(
    @InjectModel(Models.eventAttendees)
    private readonly eventAttendeeModel: Model<EventAttendeeDocument>,
    @Inject(Mappers.eventAttendee)
    private readonly eventAttendeeMapper: IMapper<
      EventAttendee,
      EventAttendeeDTO
    >,
  ) {}

  async getById(eventAttendeeId: string): Promise<EventAttendee | null> {
    const doc = await this.eventAttendeeModel.findOne({
      _id: new Types.ObjectId(eventAttendeeId),
      deletedAt: { $exists: false },
    })

    return doc ? this.eventAttendeeMapper.toDomain(doc) : null
  }

  async listByEventId(eventId: string): Promise<EventAttendee[]> {
    const docs = await this.eventAttendeeModel.find({
      deletedAt: { $exists: false },
      event: new Types.ObjectId(eventId),
    })

    return docs.map((doc) => this.eventAttendeeMapper.toDomain(doc))
  }

  async save(eventAttendee: EventAttendee): Promise<void> {
    await this.eventAttendeeModel.findOneAndUpdate(
      { _id: new Types.ObjectId(eventAttendee.eventAttendeeId) },
      formatPersistence(this.eventAttendeeMapper.toPersistence(eventAttendee)),
      { new: true, upsert: true },
    )
  }
}
