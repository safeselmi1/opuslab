import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { EnrolledChallenge } from "../../enrolled_challenge/config/enrolled-challenge.domain"
import { EnrolledChallengeDTO } from "../../enrolled_challenge/config/enrolled-challenge.dto"
import { IEnrolledChallengeRepo } from "../../enrolled_challenge/config/i-enrolled-challenge.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetChallengeSubmissionArgs,
  GetChallengeSubmissionResult,
  IGetChallengeSubmissionUseCase,
} from "./i-get-challenge-submission-use-case"

@Injectable()
export class GetChallengeSubmissionUseCase
  implements IGetChallengeSubmissionUseCase
{
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Mappers.enrolledChallenge)
    private readonly enrolledChallengeMapper: IMapper<
      EnrolledChallenge,
      EnrolledChallengeDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetChallengeSubmissionArgs,
  ): Promise<GetChallengeSubmissionResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.student_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingChallenge = await this.challengeRepo.getById({
      challengeId: args.challengeId,
    })

    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t(
          "common.errors.challenge_does_not_exist",
        ),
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

    const mappedEnrolledChallenge = this.enrolledChallengeMapper.toDTO(
      existingEnrolledChallenge,
    )

    return Right.create(mappedEnrolledChallenge)
  }
}
