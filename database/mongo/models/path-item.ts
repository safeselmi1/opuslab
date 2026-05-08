import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import mongoose, { HydratedDocument, Types } from "mongoose"

import { Checkpoint } from "./checkpoint"
import { Path } from "./path"
import { Quiz } from "./quiz"
import { Skill } from "./skill"
import { SuperSkill } from "./super-skill"

export type PathItemDocument = HydratedDocument<PathItem>

@Schema({ _id: true, collection: "pathItems", timestamps: true })
export class PathItem {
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

  @Prop({ ref: "pathItems", required: false, type: Types.ObjectId })
  nextItem?: PathItem

  @Prop({ ref: "paths", required: true, type: Types.ObjectId })
  path: Path

  @Prop({ ref: "pathItems", required: false, type: Types.ObjectId })
  prevItem?: PathItem

  @Prop({ default: mongoose.now(), type: Date })
  updatedAt: Date
}

export const PathItemSchema = SchemaFactory.createForClass(PathItem)

export const PathItemModel = mongoose.model("pathItems", PathItemSchema)
