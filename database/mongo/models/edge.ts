import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { GraphItem } from "./graph-item"

export type EdgeDocument = HydratedDocument<Edge>

@Schema({ _id: true, collection: "edges" })
export class Edge {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ ref: "graphItems", required: true, type: Types.ObjectId })
  source: GraphItem

  @Prop({ ref: "graphItems", required: true, type: Types.ObjectId })
  target: GraphItem
}

export const EdgeSchema = SchemaFactory.createForClass(Edge)
export const EdgeModel = mongoose.model("edges", EdgeSchema)
