import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { SuccessMessage } from "../../../utils/types"

export type CreateChallengeArgs = {
  category: Category
  contentFileURL: string
  coverURL: string
  defaultLanguage: string
  description: string
  difficulty?: number
  label: string
  metaTags: Array<string>
  requiredScore?: number
  score?: number
  slug: string
}

export type CreateChallengeResult = Either<never, SuccessMessage>

export interface ICreateChallengeUseCase {
  execute(args: CreateChallengeArgs): Promise<CreateChallengeResult>
}
