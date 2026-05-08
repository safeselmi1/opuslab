import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Cohort } from "./cohort"
import { User } from "./user"

export type CohortMemberDocument = HydratedDocument<CohortMember>

@Schema({ _id: true, collection: "cohortMembers" })
export class CohortMember {
  @Prop({ ref: "cohorts", required: true, type: Types.ObjectId })
  cohort: Cohort

  @Prop({ required: false, type: Date })
  expelledAt?: Date

  @Prop({ required: true, type: Date })
  joinedAt: Date

  @Prop({ ref: "users", required: true, type: Types.ObjectId })
  student: User
}

export const CohortMemberSchema = SchemaFactory.createForClass(CohortMember)

export const CohortMemberModel = mongoose.model(
  "cohortMembers",
  CohortMemberSchema,
)
