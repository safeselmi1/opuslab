import { Category } from "src/utils/constants"

import { TextContent } from "../../../utils/types"

export class Challenge {
  constructor(
    public readonly challengeId: string,
    public readonly slug: string,
    public readonly label: Array<TextContent>,
    public readonly description: Array<TextContent>,
    public readonly contentFileURL: Array<TextContent>,
    public readonly metaTags: Array<Array<TextContent>>,
    public readonly defaultLanguage: string,
    public readonly category: Category,
    public readonly coverURL: string,
    public readonly requiredScore: number,
    public readonly score: number,
    public readonly difficulty: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt?: Date,
  ) {}
}
