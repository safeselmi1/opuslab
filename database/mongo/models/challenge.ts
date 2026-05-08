import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import {
  defaultChallengeDifficulty,
  defaultChallengeRequiredScore,
  defaultChallengeScore,
} from "../../../src/utils/constants"
import { TextContent, textContentProp } from "../utils/text-content-prop"

export type ChallengeDocument = HydratedDocument<Challenge>

@Schema({
  _id: true,
  collection: "challenges",
  timestamps: true,
})
export class Challenge {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({
    enum: ["machine_learning", "coding", "design", "digital_marketing"],
    required: true,
    type: String,
  })
  category: string

  @Prop(textContentProp)
  contentFileURL: Array<TextContent>

  @Prop({ required: true, type: String })
  coverURL: string

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: true, type: String })
  defaultLanguage: string

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop(textContentProp)
  description: Array<TextContent>

  @Prop({
    default: defaultChallengeDifficulty,
    max: 3,
    min: 1,
    type: Number,
  })
  difficulty: number

  @Prop(textContentProp)
  label: Array<TextContent>

  @Prop([textContentProp])
  metaTags: Array<Array<TextContent>>

  @Prop({ default: defaultChallengeRequiredScore, type: Number })
  requiredScore: number

  @Prop({ default: defaultChallengeScore, type: Number })
  score: number

  @Prop({ required: true, type: String, unique: true })
  slug: string

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const ChallengeSchema = SchemaFactory.createForClass(Challenge)
export const ChallengeModel = mongoose.model("challenges", ChallengeSchema)
