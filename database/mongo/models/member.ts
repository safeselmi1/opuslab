import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Room } from "./room"
import { User } from "./user"

export type MemberDocument = HydratedDocument<Member>

@Schema({ collection: "members" })
export class Member {
  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ default: mongoose.now(), type: Date })
  joinedAt: Date

  @Prop({ ref: "rooms", required: true, type: Types.ObjectId })
  room: Room

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  user: User
}

export const MemberSchema = SchemaFactory.createForClass(Member)
export const MemberModel = mongoose.model("members", MemberSchema)
