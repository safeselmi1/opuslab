import { Category } from "../../../utils/constants"
import { Either } from "../../../utils/either"
import { SuccessMessage } from "../../../utils/types"

export type CreatePathArgs = {
  category: Category
  coverURL: string
  defaultLanguage: string
  description: string
  label: string
  metaTags: Array<string>
  slug: string
}

export type CreatePathResult = Either<never, SuccessMessage>

export interface ICreatePathUseCase {
  execute(args: CreatePathArgs): Promise<CreatePathResult>
}
