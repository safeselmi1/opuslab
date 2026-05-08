import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos, Services, UseCases } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IAccessService } from "../../access/i-access.services"
import { IRefreshTokenRepo } from "../../refresh_token/i-refresh-token.repo"
import { IRefreshTokenService } from "../../refresh_token/i-refresh-token.services"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IRefreshUseCase,
  RefreshArgs,
  RefreshResult,
} from "./i-refresh-use-case"

@Injectable()
export class RefreshUseCase implements IRefreshUseCase {
  constructor(
    @Inject(Repos.refresh) private readonly refreshRepo: IRefreshTokenRepo,
    @Inject(Services.refresh)
    private readonly refreshService: IRefreshTokenService,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(UseCases.access) private readonly accessService: IAccessService,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: RefreshArgs): Promise<RefreshResult> {
    const existingRefresh = await this.refreshRepo.get(args.refreshToken)
    if (!existingRefresh)
      return Left.create({
        code: "invalid_refresh_token" as const,
        message: await this.translator.t("common.errors.invalid_refresh_token"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingUser = await this.userRepo.getById(existingRefresh.owner)

    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.token_owner_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const access = await this.accessService.generateToken({
      role: existingUser.role,
      userId: existingUser.userId,
    })

    const refresh = await this.refreshService.create(existingUser.userId)

    return Right.create({ access, refresh })
  }
}
