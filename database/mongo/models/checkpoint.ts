import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { defaultCheckpointScore } from "../../../src/utils/constants"
import { TextContent, textContentProp } from "../utils/text-content-prop"

export type CheckpointDocument = HydratedDocument<Checkpoint>

@Schema({ _id: true, collection: "checkpoints", timestamps: true })
export class Checkpoint {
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

  @Prop({ default: 1, max: 3, min: 1, type: Number })
  difficulty: number

  @Prop(textContentProp)
  label: Array<TextContent>

  @Prop([textContentProp])
  metaTags: Array<Array<TextContent>>

  @Prop({ default: defaultCheckpointScore, type: Number })
  score: number

  @Prop({ required: true, type: String, unique: true })
  slug: string

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const CheckpointSchema = SchemaFactory.createForClass(Checkpoint)
export const CheckpointModel = mongoose.model("checkpoints", CheckpointSchema)
