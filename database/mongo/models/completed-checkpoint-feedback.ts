import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { Document, HydratedDocument, Types } from "mongoose"

import { Checkpoint } from "./checkpoint"
import { Path } from "./path"
import { User } from "./user"

export type CompletedCheckpointFeedbackDocument =
  HydratedDocument<CompletedCheckpointFeedback>

@Schema({
  collection: "completedCheckpointsFeedback",
  timestamps: true,
})
export class CompletedCheckpointFeedback extends Document {
  @Prop({
    ref: "checkpoints",
    required: true,
    type: Types.ObjectId,
  })
  checkpoint: Checkpoint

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
    ref: "paths",
    required: true,
    type: Types.ObjectId,
  })
  path: Path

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

export const CompletedCheckpointFeedbackSchema = SchemaFactory.createForClass(
  CompletedCheckpointFeedback,
)

export const CompletedCheckpointFeedbackModel = mongoose.model(
  "completedCheckpointsFeedback",
  CompletedCheckpointFeedbackSchema,
)
