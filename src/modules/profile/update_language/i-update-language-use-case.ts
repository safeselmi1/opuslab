import { Either } from "src/utils/either"
import { SuccessMessage, UserNotFound } from "src/utils/types"

export interface IUpdateLanguageUseCase {
  execute(args: UpdateLanguageArgs): Promise<UpdateLanguageResult>
}

export type UpdateLanguageArgs = {
  preferredLanguage: string
  userId: string
}

export type UpdateLanguageResult = Either<UserNotFound, SuccessMessage>
