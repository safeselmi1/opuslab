import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { ChoiceQuestion } from "./choice-question"
import { Path } from "./path"
import { Quiz } from "./quiz"
import { User } from "./user"

export type CompletedChoiceQuestionDocument =
  HydratedDocument<CompletedChoiceQuestion>

@Schema({ collection: "completedChoiceQuestions", timestamps: true })
export class CompletedChoiceQuestion {
  @Prop({ ref: "choiceQuestions", required: true, type: Types.ObjectId })
  choiceQuestion: ChoiceQuestion

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: true, type: Number })
  passedTime: number

  @Prop({ ref: "paths", required: true, type: Types.ObjectId })
  path: Path

  @Prop({ ref: "quizzes", required: true, type: Types.ObjectId })
  quiz: Quiz

  @Prop({ default: 0, type: Number })
  score: number

  @Prop({ enum: ["correct", "wrong", "skipped"], required: true })
  status: "correct" | "pending" | "skipped" | "wrong"

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  student: User

  @Prop([{ required: true, type: Number }])
  studentAnswer: Array<number>

  @Prop([{ required: true, type: Number }])
  takenHints: Array<number>

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const CompletedChoiceQuestionSchema = SchemaFactory.createForClass(
  CompletedChoiceQuestion,
)

export const CompletedChoiceQuestionModel = mongoose.model(
  "completedChoiceQuestions",
  CompletedChoiceQuestionSchema,
)
