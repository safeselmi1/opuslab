import { RefreshToken } from "./refresh-token"

export interface IRefreshTokenService {
  create(userId: string): Promise<RefreshToken>
}
