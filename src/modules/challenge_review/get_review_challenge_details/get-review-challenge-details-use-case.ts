import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Challenge } from "../../challenge/config/challenge.domain"
import { ChallengeDTO } from "../../challenge/config/challenge.dto"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetReviewChallengeDetailsArgs,
  GetReviewChallengeResult,
  IGetReviewChallengeDetailsUseCase,
} from "./i-get-review-challenge-details-use-case"

@Injectable()
export class GetReviewChallengeDetailsUseCase
  implements IGetReviewChallengeDetailsUseCase
{
  constructor(
    @Inject(Mappers.challenge)
    private readonly challengeMapper: IMapper<Challenge, ChallengeDTO>,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetReviewChallengeDetailsArgs,
  ): Promise<GetReviewChallengeResult> {
    const existingUser = await this.userRepo.getById(args.instructorId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingChallenge = await this.challengeRepo.getById({
      challengeId: args.challengeId,
      language: existingUser.preferredLanguage,
    })

    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t(
          "common.errors.challenge_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedChallenge = this.challengeMapper.toDTO(existingChallenge)
    return Right.create(mappedChallenge)
  }
}
