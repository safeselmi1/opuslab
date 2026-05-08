import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { HydratedDocument, Types } from "mongoose"

import { User } from "./user"

export type StreakDocument = HydratedDocument<Streak>

@Schema({ _id: true, collection: "streaks" })
export class Streak {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ required: true, type: Number })
  activityCount: number

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  student: User

  @Prop({ required: true, type: Date })
  timestamp: Date
}

export const StreakSchema = SchemaFactory.createForClass(Streak)
