import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Challenge } from "../../challenge/config/challenge.domain"
import { ChallengeDTO } from "../../challenge/config/challenge.dto"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { IEnrolledChallengeRepo } from "../config/i-enrolled-challenge.repo"
import {
  GetChallengeArgs,
  GetChallengeResult,
  IGetChallengeDetailsUseCase,
} from "./i-get-challenge-details-use-case"

@Injectable()
export class GetChallengeDetailsUseCase implements IGetChallengeDetailsUseCase {
  constructor(
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Mappers.challenge)
    private readonly challengeMapper: IMapper<Challenge, ChallengeDTO>,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetChallengeArgs): Promise<GetChallengeResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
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
        message: await this.translator.t("common.errors.challenge_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEnrolledChallenge = await this.enrolledChallengeRepo.get({
      challengeId: args.challengeId,
      studentId: args.studentId,
    })

    if (!existingEnrolledChallenge)
      return Left.create({
        code: "challenge_not_enrolled" as const,
        message: await this.translator.t(
          "common.errors.challenge_not_enrolled",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const mappedChallenge = this.challengeMapper.toDTO(existingChallenge)
    return Right.create(mappedChallenge)
  }
}
