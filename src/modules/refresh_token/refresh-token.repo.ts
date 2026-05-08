import { Inject, Injectable } from "@nestjs/common"
import { Redis } from "ioredis"

import { refreshKey } from "../../utils/constants"
import { IORedisKey } from "../redis/redis.module"
import { IRefreshTokenRepo } from "./i-refresh-token.repo"
import { RefreshToken } from "./refresh-token"

@Injectable()
export class RefreshTokenRepo implements IRefreshTokenRepo {
  constructor(@Inject(IORedisKey) private readonly redisClient: Redis) {}

  async create(refresh: RefreshToken): Promise<void> {
    const key = this.getKey(refresh.token)
    await this.redisClient.set(key, refresh.owner)
    await this.redisClient.expireat(key, refresh.expiresIn.getTime())
  }

  async get(token: string): Promise<null | RefreshToken> {
    const key = this.getKey(token)

    const owner = await this.redisClient.get(key)
    const expireTime = await this.redisClient.expiretime(key)

    if (!owner || expireTime <= 0) return null
    return new RefreshToken(token, owner, new Date(expireTime))
  }

  async remove(token: string): Promise<void> {
    const key = this.getKey(token)
    await this.redisClient.expireat(key, new Date().getTime())
  }

  private getKey(token: string): string {
    return `${refreshKey}__${token}`
  }
}
