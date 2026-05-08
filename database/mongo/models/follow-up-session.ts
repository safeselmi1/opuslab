import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Cohort } from "./cohort"
import { Event } from "./event"
import { Material } from "./material"

export type FollowUpSessionDocument = HydratedDocument<FollowUpSession>

@Schema({ _id: true, collection: "followUpSessions", timestamps: true })
export class FollowUpSession {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ ref: "cohorts", required: true, type: Types.ObjectId })
  cohort: Cohort

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ required: true, type: Date })
  endDate: Date

  @Prop({ ref: "events", required: true, type: Types.ObjectId })
  event: Event

  @Prop({
    ref: "materials",
    required: false,
    type: Types.ObjectId,
  })
  material?: Material

  @Prop({ required: true, type: Date })
  startDate: Date

  @Prop({
    default: "pending",
    enum: ["done", "canceled", "pending"],
    type: String,
  })
  status: "canceled" | "done" | "ongoing" | "pending"

  @Prop({ required: true, type: String })
  title: string

  @Prop({ required: true, type: Date })
  updateAt: Date
}

export const FollowUpSessionSchema =
  SchemaFactory.createForClass(FollowUpSession)
export const FollowUpSessionModel = mongoose.model(
  "followUpSessions",
  FollowUpSessionSchema,
)
