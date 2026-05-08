import { TextContent } from "../../utils/types"

export class Activity {
  constructor(
    public readonly activityId: string,
    public readonly statement: Array<TextContent>,
  ) {}
}
