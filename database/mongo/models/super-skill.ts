import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import {
  defaultSuperSkillDifficulty,
  defaultSuperSkillScore,
} from "../../../src/utils/constants"
import { TextContent, textContentProp } from "../utils/text-content-prop"

export type SuperSkillDocument = HydratedDocument<SuperSkill>

@Schema({ _id: true, collection: "superSkills", timestamps: true })
export class SuperSkill {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop(textContentProp)
  contentFileURL: Array<TextContent>

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: true, type: String })
  defaultLanguage: string

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop(textContentProp)
  description: Array<TextContent>

  @Prop({
    default: defaultSuperSkillDifficulty,
    max: 3,
    min: 1,
    type: Number,
  })
  difficulty: number

  @Prop(textContentProp)
  label: Array<TextContent>

  @Prop([textContentProp])
  metaTags: Array<Array<TextContent>>

  @Prop({ default: defaultSuperSkillScore, type: Number })
  score: number

  @Prop({ required: true, type: String, unique: true })
  slug: string

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const SuperSkillSchema = SchemaFactory.createForClass(SuperSkill)
export const SuperSkillModel = mongoose.model("superSkills", SuperSkillSchema)
