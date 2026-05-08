import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Path } from "./path"
import { User } from "./user"

export type VoucherRequestDocument = HydratedDocument<VoucherRequest>

@Schema({
  _id: true,
  collection: "voucherRequests",
  timestamps: true,
})
export class VoucherRequest {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop([{ ref: "paths", required: true, type: Types.ObjectId }])
  paths: Array<Path>

  @Prop({ required: false, type: String })
  reason?: string

  @Prop({
    default: "pending",
    enum: ["accepted", "denied", "pending"],
    type: String,
  })
  status: "accepted" | "denied" | "pending"

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  student: User

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const VoucherRequestSchema = SchemaFactory.createForClass(VoucherRequest)

export const VoucherRequestModel = mongoose.model(
  "voucherRequests",
  VoucherRequestSchema,
)
