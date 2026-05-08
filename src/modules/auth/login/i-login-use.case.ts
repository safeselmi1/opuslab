import { Either } from "../../../utils/either"
import { InvalidCredentials } from "../../../utils/types"
import { AccessDTO } from "../../access/access.dto"
import { RefreshToken } from "../../refresh_token/refresh-token"

export interface ILoginUseCase {
  execute(args: LoginArgs): Promise<LoginResult>
}

export type LoginArgs = {
  email: string
  password: string
  userAgent: string
}

export type LoginResult = Either<InvalidCredentials, LoginTokens>

export type LoginTokens = {
  access: AccessDTO
  refresh: RefreshToken
}
