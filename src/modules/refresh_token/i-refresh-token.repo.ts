import { RefreshToken } from "./refresh-token"

export interface IRefreshTokenRepo {
  create(refresh: RefreshToken): Promise<void>
  get(token: string): Promise<null | RefreshToken>
  remove(token: string): Promise<void>
}
