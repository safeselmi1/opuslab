import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Checkpoint } from "./checkpoint"
import { Path } from "./path"
import { User } from "./user"

export type CompletedCheckpointDocument = HydratedDocument<CompletedCheckpoint>

@Schema({ collection: "completedCheckpoints", timestamps: true })
export class CompletedCheckpoint {
  @Prop({ ref: "checkpoints", required: true, type: Types.ObjectId })
  checkpoint: Checkpoint

  @Prop({ default: false, type: Boolean })
  isCompleted: boolean

  @Prop({ required: true, type: Number })
  passedTime: number

  @Prop({ ref: "paths", required: true, type: Types.ObjectId })
  path: Path

  @Prop({ default: 0, type: Number })
  score: number

  @Prop({ default: mongoose.now(), type: Date })
  startedAt: Date

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  student: User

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
  submission: Array<{
    type: "file" | "link"
    url: string
  }>

  @Prop({ required: false, type: Date })
  submittedAt?: Date
}

export const CompletedCheckpointSchema =
  SchemaFactory.createForClass(CompletedCheckpoint)

export const CompletedCheckpointModel = mongoose.model(
  "completedCheckpoints",
  CompletedCheckpointSchema,
)
