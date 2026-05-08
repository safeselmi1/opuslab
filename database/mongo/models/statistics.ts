import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { User } from "./user"

export type StatisticsDocument = HydratedDocument<Statistics>

@Schema({ collection: "statistics" })
export class Statistics {
  @Prop({ default: 0, type: Number })
  score: number

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  student: User
}

export const StatisticsSchema = SchemaFactory.createForClass(Statistics)
export const StatisticsModel = mongoose.model("statistics", StatisticsSchema)
