import { Module } from "@nestjs/common"

import { EventHub } from "../../../providers/event-hub"
import { Hash } from "../../../providers/hashing"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { RefreshTokenModule } from "../../refresh_token/refresh-token.module"
import { UserModule } from "../../user/user.module"
import { LoginController } from "./login.controller"
import { LoginUseCase } from "./login.use-case"

@Module({
  controllers: [LoginController],
  imports: [UserModule, AccessModule, RefreshTokenModule],
  providers: [
    { provide: UseCases.login, useClass: LoginUseCase },
    { provide: Providers.hash, useClass: Hash },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class LoginModule {}
