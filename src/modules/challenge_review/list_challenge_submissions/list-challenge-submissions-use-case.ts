import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChallengeRepo } from "../../challenge/config/i-challenge.repo"
import { EnrolledChallenge } from "../../enrolled_challenge/config/enrolled-challenge.domain"
import { EnrolledChallengeDTO } from "../../enrolled_challenge/config/enrolled-challenge.dto"
import { IEnrolledChallengeRepo } from "../../enrolled_challenge/config/i-enrolled-challenge.repo"
import {
  IListChallengeSubmissionsUseCase,
  ListChallengeSubmissionsResult,
} from "./i-list-challenge-submissions-use-case"

@Injectable()
export class ListChallengeSubmissionsUseCase
  implements IListChallengeSubmissionsUseCase
{
  constructor(
    @Inject(Mappers.enrolledChallenge)
    private readonly enrolledChallengeMapper: IMapper<
      EnrolledChallenge,
      EnrolledChallengeDTO
    >,
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(challengeId: string): Promise<ListChallengeSubmissionsResult> {
    const existingChallenge = await this.challengeRepo.getById({ challengeId })

    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t("common.errors.challenge_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const challengeSubmissions =
      await this.enrolledChallengeRepo.listByChallengeId(challengeId)

    const mappedEnrolledChallenges = challengeSubmissions.map(
      this.enrolledChallengeMapper.toDTO,
    )

    return Right.create(mappedEnrolledChallenges)
  }
}
