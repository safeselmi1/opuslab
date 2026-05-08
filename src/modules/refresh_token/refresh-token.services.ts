import { Inject, Injectable } from "@nestjs/common"
import * as crypto from "crypto"
import * as moment from "moment"
import { Repos } from "src/utils/constants"

import { IRefreshTokenRepo } from "./i-refresh-token.repo"
import { IRefreshTokenService } from "./i-refresh-token.services"
import { RefreshToken } from "./refresh-token"

@Injectable()
export class RefreshTokenService implements IRefreshTokenService {
  constructor(
    @Inject(Repos.refresh) private readonly refreshRepo: IRefreshTokenRepo,
  ) {}

  async create(userId: string): Promise<RefreshToken> {
    const refreshToken = crypto.randomUUID()
    const expiresIn = moment()
      .add(process.env.JWT_REFRESH_EXPIRATION_DAYS, "days")
      .toDate()

    await this.refreshRepo.create({
      expiresIn,
      owner: userId,
      token: refreshToken,
    })

    return {
      expiresIn,
      owner: userId,
      token: refreshToken,
    }
  }
}
