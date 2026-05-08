import { Either } from "../../../utils/either"
import { InternalError, SuccessMessage } from "../../../utils/types"

export interface ILogoutUseCase {
  execute(args: LogoutArgs): Promise<LogoutResult>
}

export type LogoutArgs = {
  accessToken: string
  refreshToken: string
  userId: string
}

export type LogoutResult = Either<InternalError, SuccessMessage>
