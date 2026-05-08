import { Module } from "@nestjs/common"

import { Repos, Services } from "../../utils/constants"
import { redisModule } from "../redis/module.config"
import { RefreshTokenRepo } from "./refresh-token.repo"
import { RefreshTokenService } from "./refresh-token.services"

@Module({
  exports: [
    { provide: Repos.refresh, useClass: RefreshTokenRepo },
    { provide: Services.refresh, useClass: RefreshTokenService },
  ],
  imports: [redisModule],
  providers: [
    { provide: Repos.refresh, useClass: RefreshTokenRepo },
    { provide: Services.refresh, useClass: RefreshTokenService },
  ],
})
export class RefreshTokenModule {}
