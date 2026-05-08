import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import {
  defaultQuestionDifficulty,
  defaultQuestionEstimatedTime,
  defaultQuestionScore,
  hintRequiredScore,
} from "../../../src/utils/constants"
import { TextContent, textContentProp } from "../utils/text-content-prop"

export type ChoiceQuestionDocument = HydratedDocument<ChoiceQuestion>

@Schema({ _id: true, collection: "choiceQuestions", timestamps: true })
export class ChoiceQuestion {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop(textContentProp)
  correctAnswerFeedback: Array<TextContent>

  @Prop([Number])
  correctOptions: Array<number>

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: true, type: String })
  defaultLanguage: string

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({
    default: defaultQuestionDifficulty,
    max: 3,
    min: 1,
    type: Number,
  })
  difficulty: number

  @Prop({ default: defaultQuestionEstimatedTime, type: Number })
  estimatedTime: number

  @Prop(textContentProp)
  headline: Array<TextContent>

  @Prop({
    required: true,
    type: raw([
      {
        details: textContentProp,
        requiredScore: { default: hintRequiredScore, type: Number },
      },
    ]),
  })
  hints: Array<{
    details: Array<TextContent>
    requiredScore: number
  }>

  @Prop([textContentProp])
  metaTags: Array<Array<TextContent>>

  @Prop([textContentProp])
  options: Array<Array<TextContent>>

  @Prop({ default: defaultQuestionScore, type: Number })
  score: number

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date

  @Prop(textContentProp)
  wrongAnswerFeedback: Array<TextContent>
}

export const ChoiceQuestionSchema = SchemaFactory.createForClass(ChoiceQuestion)
export const ChoiceQuestionModel = mongoose.model(
  "choiceQuestions",
  ChoiceQuestionSchema,
)
