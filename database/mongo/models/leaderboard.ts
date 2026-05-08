import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { HydratedDocument, Types } from "mongoose"

import { League } from "./league"

export type LeaderboardDocument = HydratedDocument<Leaderboard>

@Schema({ _id: true, collection: "leaderboard" })
export class Leaderboard {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ ref: "leagues", required: true, type: Types.ObjectId })
  league: League

  @Prop({ required: true, type: Date })
  periodEnd: Date

  @Prop({ required: true, type: Date })
  periodStart: Date
}

export const LeaderboardSchema = SchemaFactory.createForClass(Leaderboard)
