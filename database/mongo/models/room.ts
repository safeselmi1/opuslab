import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { User } from "./user"

export type RoomDocument = HydratedDocument<Room>

@Schema({ _id: true, collection: "rooms", timestamps: true })
export class Room {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  creator: User

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ default: false, type: Boolean })
  isPublic: boolean

  @Prop({ required: true, type: String })
  label: string

  @Prop({ required: true, type: String })
  roomAvatarURL: string

  @Prop({ required: true, type: String, unique: true })
  slug: string

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const RoomSchema = SchemaFactory.createForClass(Room)
export const RoomModel = mongoose.model("rooms", RoomSchema)
