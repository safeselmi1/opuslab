import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Hash } from "../../../providers/hashing"
import { Providers, Repos, Services, UseCases } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IAccessService } from "../../access/i-access.services"
import { IRefreshTokenService } from "../../refresh_token/i-refresh-token.services"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ILoginUseCase, LoginArgs, LoginResult } from "./i-login-use.case"

@Injectable()
export class LoginUseCase implements ILoginUseCase {
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(UseCases.access) private readonly accessService: IAccessService,
    @Inject(Services.refresh)
    private readonly refreshService: IRefreshTokenService,
    @Inject(Providers.hash) private readonly hash: Hash,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: LoginArgs): Promise<LoginResult> {
    const existingUser = await this.userRepo.getByEmail(args.email)
    if (!existingUser)
      return Left.create({
        code: "invalid_credentials" as const,
        message: await this.translator.t("common.errors.invalid_credentials"),
        status: HttpStatus.BAD_REQUEST,
      })

    const isPasswordValid = await this.hash.compare(
      args.password,
      existingUser.password,
    )

    if (!isPasswordValid)
      return Left.create({
        code: "invalid_credentials" as const,
        message: await this.translator.t("common.errors.invalid_credentials"),
        status: HttpStatus.BAD_REQUEST,
      })

    const refresh = await this.refreshService.create(existingUser.userId)
    const access = await this.accessService.generateToken({
      role: existingUser.role,
      userId: existingUser.userId,
    })

    await this.eventHub.send({
      activity: "login",
      createdAt: new Date(),
      payload: {
        userAgent: args.userAgent,
        userId: existingUser.userId,
      },
    })

    return Right.create({ access, refresh })
  }
}
