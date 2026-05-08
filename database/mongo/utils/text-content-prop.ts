import { PropOptions, raw } from "@nestjs/mongoose"

export const textContentProp: PropOptions = {
  type: [
    {
      required: true,
      type: raw({
        content: { required: true, type: String },
        language: { required: true, type: String },
      }),
    },
  ],
}

export type TextContent = {
  content: string
  language: string
}
