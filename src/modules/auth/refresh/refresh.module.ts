import { Module } from "@nestjs/common"

import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { RefreshTokenModule } from "../../refresh_token/refresh-token.module"
import { UserModule } from "../../user/user.module"
import { RefreshController } from "./refresh.controller"
import { RefreshUseCase } from "./refresh-use-case"

@Module({
  controllers: [RefreshController],
  imports: [RefreshTokenModule, AccessModule, UserModule],
  providers: [
    { provide: UseCases.refresh, useClass: RefreshUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class RefreshModule {}
