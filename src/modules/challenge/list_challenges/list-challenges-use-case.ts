import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { Challenge } from "../config/challenge.domain"
import { ChallengeDTO } from "../config/challenge.dto"
import { IChallengeRepo } from "../config/i-challenge.repo"
import {
  CreateChallengeResult,
  IListChallengesUseCase,
  ListChallengesArgs,
} from "./i-list-challenges-use-case"

@Injectable()
export class ListChallengesUseCase implements IListChallengesUseCase {
  constructor(
    @Inject(Mappers.challenge)
    private challengeMapper: IMapper<Challenge, ChallengeDTO>,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
  ) {}

  async execute(args: ListChallengesArgs): Promise<CreateChallengeResult> {
    const challenges = await this.challengeRepo.list(args)
    const mappedChallenges = challenges.map(this.challengeMapper.toDTO)
    return Right.create(mappedChallenges)
  }
}
