import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { TextContent, textContentProp } from "../utils/text-content-prop"

export type PathDocument = HydratedDocument<Path>

@Schema({ _id: true, collection: "paths", timestamps: true })
export class Path {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({
    enum: ["machine_learning", "coding", "design", "digital_marketing"],
    required: true,
    type: String,
  })
  category: string

  @Prop({ default: 0, type: Number })
  checkpointsCount: number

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

  @Prop({ default: 0, type: Number })
  itemsCount: number

  @Prop(textContentProp)
  label: Array<TextContent>

  @Prop([textContentProp])
  metaTags: Array<Array<TextContent>>

  @Prop({ default: 0, type: Number })
  quizzesCount: number

  @Prop({ default: 0, type: Number })
  skillsCount: number

  @Prop({ required: true, type: String, unique: true })
  slug: string

  @Prop({ default: 0, type: Number })
  superSkillsCount: number

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const PathSchema = SchemaFactory.createForClass(Path)
export const PathModel = mongoose.model("paths", PathSchema)
