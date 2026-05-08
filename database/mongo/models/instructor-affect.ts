import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Path } from "./path"
import { User } from "./user"

export type InstructorAffectDocument = HydratedDocument<InstructorAffect>

@Schema({ collection: "instructorAffects" })
export class InstructorAffect {
  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  instructor: User

  @Prop({ ref: "paths", required: true, type: Types.ObjectId })
  path: Path
}

export const InstructorAffectSchema =
  SchemaFactory.createForClass(InstructorAffect)

export const InstructorAffectModel = mongoose.model(
  "instructorAffects",
  InstructorAffectSchema,
)
