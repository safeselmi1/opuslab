import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { ChoiceQuestion } from "./choice-question"
import { Quiz } from "./quiz"

export type SubQuizDocument = HydratedDocument<SubQuiz>

@Schema({ collection: "subQuizzes" })
export class SubQuiz {
  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ required: true, type: Number })
  difficulty: number

  @Prop({ required: true, type: Number })
  estimatedTime: number

  @Prop({ refPath: "questionType", required: true, type: Types.ObjectId })
  question: ChoiceQuestion

  @Prop({
    enum: ["choiceQuestions"],
    required: true,
    type: String,
  })
  questionType: string

  @Prop({ ref: "quizzes", required: true, type: Types.ObjectId })
  quiz: Quiz

  @Prop({ required: true, type: Number })
  score: number

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const SubQuizSchema = SchemaFactory.createForClass(SubQuiz)

export const SubQuizModel = mongoose.model("subQuizzes", SubQuizSchema)
