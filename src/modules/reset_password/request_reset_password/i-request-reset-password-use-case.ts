import { Either } from "../../../utils/either"
import { UserNotFound } from "../../../utils/types"

export interface IRequestResetPasswordUseCase {
  execute(userEmail: string): Promise<RequestResetPasswordResult>
}

export type RequestResetPasswordResult = Either<
  UserNotFound,
  { expiresIn: number }
>
