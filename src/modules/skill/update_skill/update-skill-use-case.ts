import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ISkillRepo } from "../config/i-skill.repo"
import {
  IUpdateSkillUseCase,
  UpdateSkillArgs,
  UpdateSkillResult,
} from "./i-update-skill-use-case"

@Injectable()
export class UpdateSkillUseCase implements IUpdateSkillUseCase {
  constructor(
    @Inject(Repos.skill) private readonly skillRepo: ISkillRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateSkillArgs): Promise<UpdateSkillResult> {
    const existingSkill = await this.skillRepo.getById({
      skillId: args.skillId,
    })

    if (!existingSkill)
      return Left.create({
        code: "skill_not_found" as const,
        message: await this.translator.t("common.errors.skill_does_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })

    if (args.label) {
      const alreadyUsedLanguages = existingSkill.label.map(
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
      const alreadyUsedLanguages = existingSkill.contentFileURL.map(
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

    if (args.metaTags) {
      const alreadyUsedLanguages = existingSkill.metaTags.map((metaTag) =>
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

    await this.skillRepo.save({
      contentFileURL: args.contentFileURL || existingSkill.contentFileURL,
      createdAt: existingSkill.createdAt,
      defaultLanguage: args.defaultLanguage || existingSkill.defaultLanguage,
      deletedAt: existingSkill.deletedAt,
      difficulty: args.difficulty || existingSkill.difficulty,
      label: args.label || existingSkill.label,
      metaTags: args.metaTags || existingSkill.metaTags,
      score: args.score || existingSkill.score,
      skillId: args.skillId,
      slug: args.slug || existingSkill.slug,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.skill_updated_successfully",
      ),
      payload: { skillId: args.skillId },
    })
  }
}
