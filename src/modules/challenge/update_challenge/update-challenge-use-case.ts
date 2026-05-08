import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChallengeRepo } from "../config/i-challenge.repo"
import {
  IUpdateChallengeUseCase,
  UpdateChallengeArgs,
  UpdateChallengeResult,
} from "./i-update-challenge-use-case"

@Injectable()
export class UpdateChallengeUseCase implements IUpdateChallengeUseCase {
  constructor(
    @Inject(Repos.challenge) private readonly challengeRepo: IChallengeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateChallengeArgs): Promise<UpdateChallengeResult> {
    const existingChallenge = await this.challengeRepo.getById({
      challengeId: args.challengeId,
    })

    if (!existingChallenge)
      return Left.create({
        code: "challenge_not_found" as const,
        message: await this.translator.t("common.errors.challenge_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const missingTranslationError = async () =>
      Left.create({
        code: "missing_translation" as const,
        message: await this.translator.t("common.errors.missing_translation"),
        status: HttpStatus.BAD_REQUEST as const,
      })

    if (args.label) {
      const alreadyUsedLanguages = existingChallenge.label.map(
        (label) => label.language,
      )

      const providedLanguages = args.label.map((label) => label.language)

      const exactLanguages = providedLanguages.some((language) =>
        alreadyUsedLanguages.includes(language),
      )

      if (
        providedLanguages.length < alreadyUsedLanguages.length ||
        !exactLanguages
      )
        return await missingTranslationError()
    }

    if (args.description) {
      const alreadyUsedLanguages = existingChallenge.description.map(
        (description) => description.language,
      )

      const providedLanguages = args.description.map((label) => label.language)

      const exactLanguages = providedLanguages.some((language) =>
        alreadyUsedLanguages.includes(language),
      )

      if (
        providedLanguages.length < alreadyUsedLanguages.length ||
        !exactLanguages
      )
        return await missingTranslationError()
    }

    if (args.contentFileURL) {
      const alreadyUsedLanguages = existingChallenge.contentFileURL.map(
        (contentFileURL) => contentFileURL.language,
      )

      const providedLanguages = args.contentFileURL.map(
        (contentFileURL) => contentFileURL.language,
      )

      const exactLanguages = providedLanguages.some((language) =>
        alreadyUsedLanguages.includes(language),
      )

      if (
        providedLanguages.length < alreadyUsedLanguages.length ||
        !exactLanguages
      )
        return await missingTranslationError()
    }

    if (args.metaTags) {
      const alreadyUsedLanguages = existingChallenge.metaTags.map((metaTag) =>
        metaTag.map((translation) => translation.language),
      )

      const providedLanguages = args.metaTags.map((metaTag) =>
        metaTag.map((translation) => translation.language),
      )

      const exactLanguages = providedLanguages.some((language) =>
        alreadyUsedLanguages.includes(language),
      )

      if (
        providedLanguages.length < alreadyUsedLanguages.length ||
        !exactLanguages
      )
        return await missingTranslationError()
    }

    await this.challengeRepo.save({
      category: args.category || existingChallenge.category,
      challengeId: args.challengeId,
      contentFileURL: args.contentFileURL || existingChallenge.contentFileURL,
      coverURL: args.coverURL || existingChallenge.coverURL,
      createdAt: existingChallenge.createdAt,
      defaultLanguage:
        args.defaultLanguage || existingChallenge.defaultLanguage,
      deletedAt: existingChallenge.deletedAt,
      description: args.description || existingChallenge.description,
      difficulty: args.difficulty || existingChallenge.difficulty,
      label: args.label || existingChallenge.label,
      metaTags: args.metaTags || existingChallenge.metaTags,
      requiredScore: args.requiredScore || existingChallenge.requiredScore,
      score: args.score || existingChallenge.score,
      slug: args.slug || existingChallenge.slug,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.challenge_updated"),
      payload: { challengeId: args.challengeId },
    })
  }
}
