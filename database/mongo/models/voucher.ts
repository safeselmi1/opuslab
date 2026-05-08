import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Path } from "./path"
import { User } from "./user"

export type VoucherDocument = HydratedDocument<Voucher>

@Schema({ collection: "vouchers", timestamps: true })
export class Voucher {
  @Prop({ required: true, type: String })
  code: string

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ required: true, type: Date })
  expiresIn: Date

  @Prop([{ ref: "paths", required: true, type: Types.ObjectId }])
  paths: Array<Path>

  @Prop({ ref: "users", required: false, type: Types.ObjectId })
  student: User
}

export const VoucherSchema = SchemaFactory.createForClass(Voucher)
export const VoucherModel = mongoose.model("vouchers", VoucherSchema)
