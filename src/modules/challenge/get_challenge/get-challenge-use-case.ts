import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Challenge } from "../config/challenge.domain"
import { ChallengeDTO } from "../config/challenge.dto"
import { IChallengeRepo } from "../config/i-challenge.repo"
import {
  GetChallengeResult,
  IGetChallengeUseCase,
} from "./i-get-challenge-use-case"

@Injectable()
export class GetChallengeUseCase implements IGetChallengeUseCase {
  constructor(
    @Inject(Mappers.challenge)
    private readonly challengeMapper: IMapper<Challenge, ChallengeDTO>,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(challengeId: string): Promise<GetChallengeResult> {
    const existingChallenge = await this.challengeRepo.getById({ challengeId })
    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t("common.errors.challenge_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedChallenge = this.challengeMapper.toDTO(existingChallenge)
    return Right.create(mappedChallenge)
  }
}
