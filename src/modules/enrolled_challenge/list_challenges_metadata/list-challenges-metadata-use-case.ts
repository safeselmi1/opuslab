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
  IListChallengesMetadataUseCase,
  ListChallengesMetadataArgs,
  ListChallengesMetadataResult,
} from "./i-list-challenges-metadata-use-case"

@Injectable()
export class ListChallengesMetadataUseCase
  implements IListChallengesMetadataUseCase
{
  constructor(
    @Inject(Mappers.challenge)
    private readonly challengeMapper: IMapper<Challenge, ChallengeDTO>,
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListChallengesMetadataArgs,
  ): Promise<ListChallengesMetadataResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const challenges = await this.challengeRepo.list({
      category: args.category,
      language: existingUser.preferredLanguage,
    })

    const mappedChallenges = challenges.map((challenge) => ({
      ...this.challengeMapper.toDTO(challenge),
      contentFileURL: undefined,
    }))

    return Right.create(mappedChallenges)
  }
}
