import { Either } from "src/utils/either"
import { InvalidOperation, SuccessMessage, UserNotFound } from "src/utils/types"

export interface IResetPasswordUseCase {
  execute(args: ResetPasswordArgs): Promise<ResetPasswordResult>
}

export type ResetPasswordArgs = {
  code: number
  email: string
  newPassword: string
}

export type ResetPasswordResult = Either<
  InvalidOperation | UserNotFound,
  SuccessMessage
>
