import { Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import {
  defaultChallengeDifficulty,
  defaultChallengeRequiredScore,
  defaultChallengeScore,
  Repos,
} from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { Challenge } from "../config/challenge.domain"
import { IChallengeRepo } from "../config/i-challenge.repo"
import {
  CreateChallengeArgs,
  CreateChallengeResult,
  ICreateChallengeUseCase,
} from "./i-create-challenge-use-case"

@Injectable()
export class CreateChallengeUseCase implements ICreateChallengeUseCase {
  constructor(
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreateChallengeArgs): Promise<CreateChallengeResult> {
    const createdAt = new Date()
    const challengeId = generateId()

    const newChallenge = {
      category: args.category,
      challengeId,
      contentFileURL: [
        { content: args.contentFileURL, language: args.defaultLanguage },
      ],
      coverURL: args.coverURL,
      createdAt,
      defaultLanguage: args.defaultLanguage,
      deletedAt: undefined,
      description: [
        { content: args.description, language: args.defaultLanguage },
      ],
      difficulty: args.difficulty || defaultChallengeDifficulty,
      label: [{ content: args.label, language: args.defaultLanguage }],
      metaTags: args.metaTags.map((metaTag) => [
        { content: metaTag, language: args.defaultLanguage },
      ]),
      requiredScore: defaultChallengeRequiredScore,
      score: defaultChallengeScore,
      slug: args.slug,
      updatedAt: createdAt,
    } satisfies Challenge

    await this.challengeRepo.save(newChallenge)

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.challenge_created_successfully",
      ),
      payload: { challengeId },
    })
  }
}
