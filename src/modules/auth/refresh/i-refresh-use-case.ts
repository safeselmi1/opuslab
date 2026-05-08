import { HttpStatus } from "@nestjs/common"

import { Either } from "../../../utils/either"
import { UserNotFound } from "../../../utils/types"
import { AccessDTO } from "../../access/access.dto"
import { RefreshToken } from "../../refresh_token/refresh-token"

export type InvalidRefreshToken = {
  code: "invalid_refresh_token"
  message: string
  status: HttpStatus.BAD_REQUEST
}

export interface IRefreshUseCase {
  execute(args: RefreshArgs): Promise<RefreshResult>
}

export type RefreshArgs = {
  refreshToken: string
  userAgent: string
}

export type RefreshResult = Either<
  InvalidRefreshToken | UserNotFound,
  LoginTokens
>

type LoginTokens = {
  access: AccessDTO
  refresh: RefreshToken
}
