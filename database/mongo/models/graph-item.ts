import { Prop, raw, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"
import { Position } from "src/utils/types"

import { Checkpoint } from "./checkpoint"
import { Quiz } from "./quiz"
import { Skill } from "./skill"
import { SuperSkill } from "./super-skill"

export type GraphItemDocument = HydratedDocument<GraphItem>

@Schema({ _id: true, collection: "graphItems", timestamps: true })
export class GraphItem {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop({ default: mongoose.now(), type: Date })
  createdAt: Date

  @Prop({ required: false, type: Date })
  deletedAt?: Date

  @Prop({ refPath: "entityType", required: true, type: Types.ObjectId })
  entity: Checkpoint | Quiz | Skill | SuperSkill

  @Prop({
    enum: ["skills", "quizzes", "superSkills", "checkpoints"],
    required: true,
    type: String,
  })
  entityType: "checkpoints" | "quizzes" | "skills" | "superSkills"

  @Prop({
    required: true,
    type: raw({
      x: { required: true, type: Number },
      y: { required: true, type: Number },
    }),
  })
  position: Position

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const GraphItemSchema = SchemaFactory.createForClass(GraphItem)
export const GraphItemModel = mongoose.model("graphItems", GraphItemSchema)
