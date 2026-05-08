import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Leaderboard } from "./leaderboard"
import { User } from "./user"

export type LeaderboardEntryDocument = HydratedDocument<LeaderboardEntry>

@Schema({ collection: "leaderboardEntries" })
export class LeaderboardEntry {
  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ ref: "leaderboard", required: true, type: Types.ObjectId })
  leaderboard: Leaderboard

  @Prop({ default: 0, type: Number })
  points: number

  @Prop({ required: true, type: Number })
  rank: number

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  student: User

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const LeaderboardEntrySchema =
  SchemaFactory.createForClass(LeaderboardEntry)
