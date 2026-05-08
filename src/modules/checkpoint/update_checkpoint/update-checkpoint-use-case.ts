import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICheckpointRepo } from "../config/i-checkpoint.repo"
import {
  IUpdateCheckpointUseCase,
  UpdateCheckpointArgs,
  UpdateCheckpointResult,
} from "./i-update-checkpoint-use-case"

@Injectable()
export class UpdateCheckpointUseCase implements IUpdateCheckpointUseCase {
  constructor(
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateCheckpointArgs): Promise<UpdateCheckpointResult> {
    const existingCheckpoint = await this.checkpointRepo.getById({
      checkpointId: args.checkpointId,
    })

    if (!existingCheckpoint)
      return Left.create({
        code: "checkpoint_not_found",
        message: await this.translator.t(
          "common.errors.checkpoint_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    if (args.label) {
      const alreadyUsedLanguages = existingCheckpoint.label.map(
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
          code: "missing_translation",
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    if (args.contentFileURL) {
      const alreadyUsedLanguages = existingCheckpoint.contentFileURL.map(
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
          code: "missing_translation",
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    if (args.metaTags) {
      const alreadyUsedLanguages = existingCheckpoint.metaTags.map((metaTag) =>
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
          code: "missing_translation",
          message: await this.translator.t("common.errors.missing_translation"),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    await this.checkpointRepo.save({
      checkpointId: args.checkpointId,
      contentFileURL: args.contentFileURL || existingCheckpoint.contentFileURL,
      createdAt: existingCheckpoint.createdAt,
      defaultLanguage:
        args.defaultLanguage || existingCheckpoint.defaultLanguage,
      deletedAt: existingCheckpoint.deletedAt,
      difficulty: args.difficulty || existingCheckpoint.difficulty,
      label: args.label || existingCheckpoint.label,
      metaTags: args.metaTags || existingCheckpoint.metaTags,
      score: args.score || existingCheckpoint.score,
      slug: args.slug || existingCheckpoint.slug,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.checkpoint_updated_successfully",
      ),
      payload: { checkpointId: args.checkpointId },
    })
  }
}
