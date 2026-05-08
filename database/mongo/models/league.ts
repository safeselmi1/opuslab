import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { HydratedDocument, Types } from "mongoose"

import { TextContent, textContentProp } from "../utils/text-content-prop"

export type LeagueDocument = HydratedDocument<League>

@Schema({ _id: true, collection: "leagues" })
export class League {
  @Prop({ type: Types.ObjectId })
  _id: Types.ObjectId

  @Prop(textContentProp)
  description: Array<TextContent>

  @Prop({ required: true, type: String })
  iconURL: string

  @Prop(textContentProp)
  name: Array<TextContent>

  @Prop({ required: true, type: Number })
  tierLevel: number
}

export const LeagueSchema = SchemaFactory.createForClass(League)
