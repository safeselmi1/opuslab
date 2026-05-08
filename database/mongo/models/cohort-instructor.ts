import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Cohort } from "./cohort"
import { User } from "./user"

export type CohortInstructorDocument = HydratedDocument<CohortInstructor>

@Schema({ collection: "cohortInstructors" })
export class CohortInstructor {
  @Prop({ required: true, type: Date })
  affectedAt: Date

  @Prop({ ref: "cohorts", required: true, type: Types.ObjectId })
  cohort: Cohort

  @Prop({ required: false, type: Date })
  expelledAt?: Date

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  instructor: User
}

export const CohortInstructorSchema =
  SchemaFactory.createForClass(CohortInstructor)

export const CohortInstructorModel = mongoose.model(
  "cohortInstructors",
  CohortInstructorSchema,
)
