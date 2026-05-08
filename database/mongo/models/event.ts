import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Cohort } from "./cohort"

export type EventDocument = HydratedDocument<Event>

@Schema({
  collection: "events",
  timestamps: true,
})
export class Event {
  @Prop({ ref: "cohorts", required: true, type: Types.ObjectId })
  cohort: Cohort

  @Prop({ required: true, type: String })
  conferenceURL: string

  @Prop({ type: Date })
  deletedAt?: Date

  @Prop({ required: true, type: Date })
  endDate: Date

  @Prop({ required: true, type: Date })
  startDate: Date

  @Prop({
    enum: ["pending", "ongoing", "canceled"],
    required: true,
    type: String,
  })
  status: "canceled" | "ongoing" | "pending"

  @Prop({ required: true, type: String })
  title: string
}

export const EventSchema = SchemaFactory.createForClass(Event)
export const EventModel = mongoose.model("events", EventSchema)
