import { Inject, Injectable } from "@nestjs/common"
import { accessKey, Repos } from "src/utils/constants"

import { ICacheRepo } from "../cache/i-cache.repo"
import { IWhiteListRepo } from "./i-white-list.repo"

@Injectable()
export class WhiteListRepo implements IWhiteListRepo {
  constructor(
    @Inject(Repos.cache) private readonly whiteListCache: ICacheRepo<string>,
  ) {}

  async add(userId: string, token: string): Promise<void> {
    const key = this.getKey(userId)
    await this.whiteListCache.push(key, token)
  }

  async clear(userId: string): Promise<void> {
    const key = this.getKey(userId)
    await this.whiteListCache.clear(key)
  }

  async exists(userId: string, token: string): Promise<boolean> {
    const key = this.getKey(userId)
    const tokenIndex = await this.whiteListCache.search(key, token)
    return tokenIndex > -1
  }

  async remove(userId: string, token: string): Promise<void> {
    const key = this.getKey(userId)
    await this.whiteListCache.remove(key, token)
  }

  private getKey(userId: string): string {
    return `${accessKey}__${userId}`
  }
}
