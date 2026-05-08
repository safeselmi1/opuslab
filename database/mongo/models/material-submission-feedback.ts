import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { Document, HydratedDocument, Types } from "mongoose"

import { Cohort } from "./cohort"
import { Material } from "./material"
import { User } from "./user"

export type MaterialSubmissionFeedbackDocument =
  HydratedDocument<MaterialSubmissionFeedback>

@Schema({
  collection: "materialSubmissionsFeedback",
  timestamps: true,
})
export class MaterialSubmissionFeedback extends Document {
  @Prop({
    ref: "cohorts",
    required: true,
    type: Types.ObjectId,
  })
  cohort: Cohort

  @Prop({ required: true, type: Date })
  evaluatedAt: Date

  @Prop([
    raw({
      type: {
        enum: ["file", "link"],
        required: true,
        type: String,
      },
      url: {
        required: true,
        type: String,
      },
    }),
  ])
  feedback: Array<{
    type: "file" | "link"
    url: string
  }>

  @Prop({
    ref: "materials",
    required: true,
    type: Types.ObjectId,
  })
  material: Material

  @Prop({
    required: true,
    type: Number,
  })
  score: number

  @Prop({
    ref: "users",
    required: true,
    type: Types.ObjectId,
  })
  student: User

  @Prop({
    of: Number,
    required: true,
    type: Map,
  })
  survey: Record<string, number>
}

export const MaterialSubmissionFeedbackSchema = SchemaFactory.createForClass(
  MaterialSubmissionFeedback,
)

export const MaterialSubmissionFeedbackModel = mongoose.model(
  "materialSubmissionsFeedback",
  MaterialSubmissionFeedbackSchema,
)
