import { TextContent } from "../../../utils/types"

export class SkillDTO {
  constructor(
    public readonly skillId: string,
    public readonly slug: string,
    public readonly label: Array<TextContent>,
    public readonly contentFileURL: Array<TextContent>,
    public readonly metaTags: Array<Array<TextContent>>,
    public readonly defaultLanguage: string,
    public readonly score: number,
    public readonly difficulty: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
