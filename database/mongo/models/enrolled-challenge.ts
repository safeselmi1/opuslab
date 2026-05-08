import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Challenge } from "./challenge"
import { User } from "./user"

export type EnrolledChallengeDocument = HydratedDocument<EnrolledChallenge>

@Schema({ collection: "enrolledChallenges", timestamps: true })
export class EnrolledChallenge {
  @Prop({ ref: "challenges", required: true, type: Types.ObjectId })
  challenge: Challenge

  @Prop({ required: false, type: String })
  feedbackDocumentURL?: string

  @Prop({ default: false, type: Boolean })
  isCompleted: boolean

  @Prop({ default: false, type: Boolean })
  isRated: boolean

  @Prop({ required: true, type: Number })
  passedTime: number

  @Prop({ enum: ["file", "link"], required: false, type: String })
  projectType?: string

  @Prop({ default: 0, type: Number })
  score: number

  @Prop({ default: mongoose.now(), type: Date })
  startedAt: Date

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  student: User

  @Prop({ required: false, type: String })
  studentProjectURL?: string

  @Prop({ required: false, type: Date })
  submittedAt?: Date
}

export const EnrolledChallengeSchema =
  SchemaFactory.createForClass(EnrolledChallenge)

export const EnrolledChallengeModel = mongoose.model(
  "enrolledChallenges",
  EnrolledChallengeSchema,
)
