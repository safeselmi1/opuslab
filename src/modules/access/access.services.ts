import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import * as moment from "moment"
import { Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { Translator } from "../translator/translator.service"
import { AccessDTO } from "./access.dto"
import {
  BaseToken,
  IAccessService,
  VerifyTokenResult,
} from "./i-access.services"
import { IWhiteListRepo } from "./i-white-list.repo"

@Injectable()
export class AccessService implements IAccessService {
  constructor(
    @Inject(Repos.whiteList)
    private readonly whiteListRepository: IWhiteListRepo,
    private readonly jwtService: JwtService,
    private readonly translator: Translator,
  ) {}

  async generateToken<T extends BaseToken>(payload: T): Promise<AccessDTO> {
    const token = this.jwtService.sign(payload, {
      expiresIn: Number(process.env.JWT_ACCESS_EXPIRATION_MINUTES) * 60,
      secret: process.env.JWT_SECRET,
    })

    const expiresIn = moment()
      .add(process.env.JWT_ACCESS_EXPIRATION_MINUTES, "minutes")
      .valueOf()

    await this.whiteListRepository.add(payload.userId, token)
    return new AccessDTO(token, expiresIn)
  }

  async verifyToken<U extends BaseToken>(
    authorizationHeader: string,
  ): Promise<VerifyTokenResult<U>> {
    const tokenParts = authorizationHeader.split(" ")
    if (tokenParts.length !== 2)
      return Left.create({
        code: "invalid_token" as const,
        message: await this.translator.t("common.errors.invalid_token_format"),
        status: HttpStatus.BAD_REQUEST,
      })

    const [_, token] = tokenParts
    let payload: U

    try {
      const options = { secret: process.env.JWT_SECRET }
      payload = this.jwtService.verify<U>(token, options)
    } catch (error) {
      return Left.create({
        code: "invalid_token" as const,
        message: await this.translator.t("common.errors.invalid_token"),
        status: HttpStatus.BAD_REQUEST,
      })
    }

    const isWhiteListed = await this.whiteListRepository.exists(
      payload.userId,
      token,
    )
    if (!isWhiteListed)
      return Left.create({
        code: "invalid_token" as const,
        message: await this.translator.t("common.errors.invalid_token"),
        status: HttpStatus.BAD_REQUEST,
      })

    return Right.create(payload)
  }
}
