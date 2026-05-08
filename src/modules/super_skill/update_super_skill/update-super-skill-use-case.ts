import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ISuperSkillRepo } from "../config/i-super-skill.repo"
import {
  IUpdateSuperSkillUseCase,
  UpdateSuperSkillArgs,
  UpdateSuperSkillResult,
} from "./i-update-super-skill-use-case"

@Injectable()
export class UpdateSuperSkillUseCase implements IUpdateSuperSkillUseCase {
  constructor(
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateSuperSkillArgs): Promise<UpdateSuperSkillResult> {
    const existingSuperSkill = await this.superSkillRepo.getById({
      superSkillId: args.superSkillId,
    })

    if (!existingSuperSkill)
      return Left.create({
        code: "super_skill_not_found" as const,
        message: await this.translator.t(
          "common.errors.super_skill_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    if (args.label) {
      const alreadyUsedLanguages = existingSuperSkill.label.map(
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

    if (args.contentFileURL) {
      const alreadyUsedLanguages = existingSuperSkill.contentFileURL.map(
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
        return Left.create({
          code: "missing_translation" as const,
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    if (args.description) {
      const alreadyUsedLanguages = existingSuperSkill.description.map(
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
      const alreadyUsedLanguages = existingSuperSkill.metaTags.map((metaTag) =>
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

    await this.superSkillRepo.save({
      contentFileURL: args.contentFileURL || existingSuperSkill.contentFileURL,
      createdAt: existingSuperSkill.createdAt,
      defaultLanguage:
        args.defaultLanguage || existingSuperSkill.defaultLanguage,
      deletedAt: existingSuperSkill.deletedAt,
      description: args.description || existingSuperSkill.description,
      difficulty: args.difficulty || existingSuperSkill.difficulty,
      label: args.label || existingSuperSkill.label,
      metaTags: args.metaTags || existingSuperSkill.metaTags,
      score: args.score || existingSuperSkill.score,
      slug: args.slug || existingSuperSkill.slug,
      superSkillId: args.superSkillId,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.super_skill_updated_successfully",
      ),
      payload: { superSkillId: args.superSkillId },
    })
  }
}
