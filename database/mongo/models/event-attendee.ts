import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Event } from "./event"
import { User } from "./user"

export type EventAttendeeDocument = HydratedDocument<EventAttendee>

@Schema({ collection: "eventAttendees", timestamps: true })
export class EventAttendee {
  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  attendee: User

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ type: Date })
  deletedAt?: Date

  @Prop({ ref: "events", required: true, type: Types.ObjectId })
  event: Event

  @Prop({
    enum: ["student", "instructor"],
    required: true,
    type: String,
  })
  role: "instructor" | "student"

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const EventAttendeeSchema = SchemaFactory.createForClass(EventAttendee)
export const EventAttendeeModel = mongoose.model(
  "eventAttendee",
  EventAttendeeSchema,
)
