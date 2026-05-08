import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Cohort } from "./cohort"
import { Material } from "./material"
import { User } from "./user"

export type MaterialSubmissionDocument = HydratedDocument<MaterialSubmission>

@Schema({
  collection: "materialSubmissions",
  timestamps: true,
})
export class MaterialSubmission {
  @Prop({
    ref: "cohorts",
    required: true,
    type: Types.ObjectId,
  })
  cohort: Cohort

  @Prop({
    ref: "materials",
    required: true,
    type: Types.ObjectId,
  })
  material: Material

  @Prop({
    default: "pending",
    enum: ["pending", "on_time_submitted ", "late_submitted"],
    type: String,
  })
  status: "late_submitted" | "on_time_submitted " | "pending"

  @Prop({
    ref: "users",
    required: true,
    type: Types.ObjectId,
  })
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

  @Prop({ default: mongoose.now(), type: Date })
  submittedAt: Date
}

export const MaterialSubmissionSchema =
  SchemaFactory.createForClass(MaterialSubmission)

export const MaterialSubmissionModel = mongoose.model(
  "materialSubmissions",
  MaterialSubmissionSchema,
)
