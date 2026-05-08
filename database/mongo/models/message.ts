import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Room } from "./room"
import { User } from "./user"

export type MessageDocument = HydratedDocument<Message>

@Schema({ _id: true, collection: "messages" })
export class Message {
  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ required: true, type: String })
  message: string

  @Prop({ ref: "rooms", required: true, type: Types.ObjectId })
  room: Room

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  sender: User

  @Prop({ default: mongoose.now(), type: Date })
  sentAt: Date
}

export const MessageSchema = SchemaFactory.createForClass(Message)
export const MessageModel = mongoose.model("messages", MessageSchema)
