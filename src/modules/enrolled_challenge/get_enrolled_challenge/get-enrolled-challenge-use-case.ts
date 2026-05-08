import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { EnrolledChallenge } from "../config/enrolled-challenge.domain"
import { EnrolledChallengeDTO } from "../config/enrolled-challenge.dto"
import { IEnrolledChallengeRepo } from "../config/i-enrolled-challenge.repo"
import {
  GetEnrolledChallengeArgs,
  GetEnrolledChallengeResult,
  IGetEnrolledChallengeUseCase,
} from "./i-get-enrolled-challenge-use-case"

@Injectable()
export class GetEnrolledChallengeUseCase
  implements IGetEnrolledChallengeUseCase
{
  constructor(
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Mappers.enrolledChallenge)
    private readonly enrolledChallengeMapper: IMapper<
      EnrolledChallenge,
      EnrolledChallengeDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetEnrolledChallengeArgs,
  ): Promise<GetEnrolledChallengeResult> {
    const existingChallenge = await this.challengeRepo.getById({
      challengeId: args.challengeId,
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

    const mappedChallenges = this.enrolledChallengeMapper.toDTO(
      existingEnrolledChallenge,
    )

    return Right.create(mappedChallenges)
  }
}
