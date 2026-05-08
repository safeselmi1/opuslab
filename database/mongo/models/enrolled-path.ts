import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Path } from "./path"
import { PathItem } from "./path-item"
import { User } from "./user"

export type EnrolledPathDocument = HydratedDocument<EnrolledPath>

@Schema({ collection: "enrolledPaths", timestamps: true })
export class EnrolledPath {
  @Prop({ required: false, type: String })
  certificate: string

  @Prop({ default: 0, type: Number })
  completedItemsCount: number

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ ref: "paths", required: true, type: Types.ObjectId })
  path: Path

  @Prop({ default: null, ref: "pathItems", type: Types.ObjectId })
  progressPointer: null | PathItem

  @Prop({ default: 0, type: Number })
  score: number

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  student: User

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const EnrolledPathSchema = SchemaFactory.createForClass(EnrolledPath)

export const EnrolledPathModel = mongoose.model(
  "enrolledPaths",
  EnrolledPathSchema,
)
