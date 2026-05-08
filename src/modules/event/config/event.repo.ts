import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, PipelineStage, Types } from "mongoose"

import { EventDocument } from "../../../../database/mongo/models/event"
import { IMapper } from "../../../common/mapper"
import { Mappers, Models } from "../../../utils/constants"
import { formatPersistence } from "../../../utils/format-persistence"
import { Event } from "./event.domain"
import { EventDTO } from "./event.dto"
import { IEventRepo, ListEventFilters } from "./i-event.repo"

type Scope = "admin" | "instructor" | "student"

@Injectable()
export class EventRepo implements IEventRepo {
  constructor(
    @InjectModel(Models.events)
    private readonly eventModel: Model<EventDocument>,
    @Inject(Mappers.event)
    private readonly eventMapper: IMapper<Event, EventDTO>,
  ) {}

  async getById(eventId: string): Promise<Event | null> {
    const [existing] = await this.aggregate({}, { eventId, scope: "admin" })
    return existing ? this.eventMapper.toDomain(existing) : null
  }

  async listForInstructor(
    userId: string,
    filters: ListEventFilters,
  ): Promise<Event[]> {
    const rows = await this.aggregate(filters, { scope: "instructor", userId })
    return rows.map(this.eventMapper.toDomain)
  }

  async listForStudent(
    userId: string,
    filters: ListEventFilters,
  ): Promise<Event[]> {
    const rows = await this.aggregate(filters, { scope: "student", userId })
    return rows.map(this.eventMapper.toDomain)
  }

  async save(event: Event): Promise<void> {
    await this.eventModel.findOneAndUpdate(
      { _id: new Types.ObjectId(event.eventId) },
      formatPersistence(this.eventMapper.toPersistence(event)),
      { new: true, upsert: true },
    )
  }

  private aggregate(
    args: ListEventFilters,
    ctx: { eventId?: string; scope: Scope; userId?: string },
  ) {
    const pipeline: Array<PipelineStage> = []

    if (ctx.eventId) {
      pipeline.push({ $match: { _id: new Types.ObjectId(ctx.eventId) } })
    }

    pipeline.push({ $match: { deletedAt: { $exists: false } } })

    if (args.cohort) {
      pipeline.push({ $match: { cohort: new Types.ObjectId(args.cohort) } })
    }

    const dateMatch: any = {}
    if (args.startDate)
      dateMatch.startDate = {
        ...(dateMatch.startDate || {}),
        $gte: args.startDate,
      }
    if (args.endDate)
      dateMatch.endDate = { ...(dateMatch.endDate || {}), $lte: args.endDate }
    if (Object.keys(dateMatch).length) pipeline.push({ $match: dateMatch })

    if (args.status?.length) {
      pipeline.push({ $match: { status: { $in: args.status } } })
    }

    if (ctx.scope !== "admin") {
      pipeline.push({
        $lookup: {
          as: "mine",
          from: "eventattendees",
          let: { eid: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$event", "$$eid"] },
                attendee: new Types.ObjectId(ctx.userId!),
                deletedAt: { $exists: false },
                role: ctx.scope === "instructor" ? "instructor" : "student",
              },
            },
          ],
        },
      })
      pipeline.push({ $match: { $expr: { $gt: [{ $size: "$mine" }, 0] } } })
    }

    pipeline.push({
      $project: {
        _id: 1,
        cohort: 1,
        conferenceURL: 1,
        createdAt: 1,
        deletedAt: 1,
        endDate: 1,
        googleEventId: 1,
        startDate: 1,
        status: 1,
        title: 1,
        updatedAt: 1,
      },
    })

    pipeline.push({ $sort: { _id: -1, startDate: -1 } })

    return this.eventModel.aggregate(pipeline)
  }
}
