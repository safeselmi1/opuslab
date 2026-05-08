import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Checkpoint } from "./checkpoint"
import { Cohort } from "./cohort"
import { FollowUpSession } from "./follow-up-session"

export type MaterialDocument = HydratedDocument<Material>

@Schema({
  collection: "materials",
  timestamps: true,
})
export class Material {
  @Prop({
    ref: "cohorts",
    required: true,
    type: Types.ObjectId,
  })
  cohort: Cohort

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: true, type: Date })
  deadline: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({
    ref: "followUpSessions",
    required: true,
    type: Types.ObjectId,
  })
  followUpSession: FollowUpSession

  @Prop({
    ref: "checkpoints",
    required: true,
    type: Types.ObjectId,
  })
  material: Checkpoint

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const MaterialSchema = SchemaFactory.createForClass(Material)
export const MaterialModel = mongoose.model("materials", MaterialSchema)
