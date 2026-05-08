import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathRepo } from "../config/i-path.repo"
import {
  IUpdatePathUseCase,
  UpdatePathArgs,
  UpdatePathResult,
} from "./i-update-path-use-case"

@Injectable()
export class UpdatePathUseCase implements IUpdatePathUseCase {
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdatePathArgs): Promise<UpdatePathResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_does_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })

    if (args.label) {
      const alreadyUsedLanguages = existingPath.label.map(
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
        return Left.create({
          code: "missing_translation" as const,
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    if (args.description) {
      const alreadyUsedLanguages = existingPath.description.map(
        (description) => description.language,
      )

      const providedLanguages = args.description.map(
        (description) => description.language,
      )

      const exactLanguages = providedLanguages.some((language) =>
        alreadyUsedLanguages.includes(language),
      )

      if (
        providedLanguages.length < alreadyUsedLanguages.length ||
        !exactLanguages
      )
        return Left.create({
          code: "missing_translation" as const,
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    if (args.metaTags) {
      const alreadyUsedLanguages = existingPath.metaTags.map((metaTag) =>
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
        return Left.create({
          code: "missing_translation" as const,
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    await this.pathRepo.save({
      category: args.category || existingPath.category,
      checkpointsCount: existingPath.checkpointsCount,
      coverURL: args.coverURL || existingPath.coverURL,
      createdAt: existingPath.createdAt,
      defaultLanguage: args.defaultLanguage || existingPath.defaultLanguage,
      deletedAt: existingPath.deletedAt,
      description: args.description || existingPath.description,
      itemsCount: existingPath.itemsCount,
      label: args.label || existingPath.label,
      metaTags: args.metaTags || existingPath.metaTags,
      pathId: existingPath.pathId,
      quizzesCount: existingPath.quizzesCount,
      skillsCount: existingPath.skillsCount,
      slug: args.slug || existingPath.slug,
      superSkillsCount: existingPath.superSkillsCount,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.path_updated"),
      payload: { pathId: args.pathId },
    })
  }
}
