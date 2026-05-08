import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { Challenge } from "../../challenge/config/challenge.domain"
import { ChallengeDTO } from "../../challenge/config/challenge.dto"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import {
  IListReviewChallengesUseCase,
  ListReviewChallengesArgs,
  ListReviewChallengesResult,
} from "./i-list-review-challenges-use-case"

@Injectable()
export class ListReviewChallengesUseCase
  implements IListReviewChallengesUseCase
{
  constructor(
    @Inject(Mappers.challenge)
    private readonly challengeMapper: IMapper<Challenge, ChallengeDTO>,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
  ) {}

  async execute(
    args: ListReviewChallengesArgs,
  ): Promise<ListReviewChallengesResult> {
    const challenges = await this.challengeRepo.list(args)
    const mappedChallenges = challenges.map(this.challengeMapper.toDTO)
    return Right.create(mappedChallenges)
  }
}
