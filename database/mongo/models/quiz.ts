import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { TextContent, textContentProp } from "../utils/text-content-prop"

export type QuizDocument = HydratedDocument<Quiz>

@Schema({ _id: true, collection: "quizzes", timestamps: true })
export class Quiz {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: true, type: String })
  defaultLanguage: string

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ default: 0, type: Number })
  difficulty: number

  @Prop(textContentProp)
  label: Array<TextContent>

  @Prop([textContentProp])
  metaTags: Array<Array<TextContent>>

  @Prop({ default: 0, type: Number })
  questionsCount: number

  @Prop({ default: 0, type: Number })
  score: number

  @Prop({ required: true, type: String, unique: true })
  slug: string

  @Prop({ default: 0, type: Number })
  totalTime: number

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const QuizSchema = SchemaFactory.createForClass(Quiz)
export const QuizModel = mongoose.model("quizzes", QuizSchema)
