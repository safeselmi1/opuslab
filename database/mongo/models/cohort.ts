import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Path } from "./path"

export type CohortDocument = HydratedDocument<Cohort>

@Schema({ _id: true, collection: "cohorts", timestamps: true })
export class Cohort {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ required: true, type: Date })
  endDate?: Date

  @Prop({ default: 0, type: Number })
  instructorsCount: number

  @Prop({ required: true, type: String })
  name: string

  @Prop({ ref: "paths", required: true, type: Types.ObjectId })
  path: Path

  @Prop({ required: true, type: Date })
  startDate: Date

  @Prop({
    enum: ["ongoing", "finished", "incoming"],
    required: true,
    type: String,
  })
  status?: string

  @Prop({ default: 0, type: Number })
  studentsCount: number

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}
export const CohortSchema = SchemaFactory.createForClass(Cohort)
export const CohortModel = mongoose.model("cohorts", CohortSchema)
