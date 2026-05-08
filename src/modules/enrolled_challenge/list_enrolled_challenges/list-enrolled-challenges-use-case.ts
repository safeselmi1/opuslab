import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { EnrolledChallenge } from "../config/enrolled-challenge.domain"
import { EnrolledChallengeDTO } from "../config/enrolled-challenge.dto"
import { IEnrolledChallengeRepo } from "../config/i-enrolled-challenge.repo"
import {
  IListEnrolledChallengesUseCase,
  ListEnrolledChallengesResult,
} from "./i-list-enrolled-challenges-use-case"

@Injectable()
export class ListEnrolledChallengesUseCase
  implements IListEnrolledChallengesUseCase
{
  constructor(
    @Inject(Repos.enrolledChallenge)
    private readonly enrolledChallengeRepo: IEnrolledChallengeRepo,
    @Inject(Mappers.enrolledChallenge)
    private readonly enrolledChallengeMapper: IMapper<
      EnrolledChallenge,
      EnrolledChallengeDTO
    >,
  ) {}

  async execute(studentId: string): Promise<ListEnrolledChallengesResult> {
    const challenges =
      await this.enrolledChallengeRepo.listByStudentId(studentId)
    const mappedChallenges = challenges.map(this.enrolledChallengeMapper.toDTO)
    return Right.create(mappedChallenges)
  }
}
