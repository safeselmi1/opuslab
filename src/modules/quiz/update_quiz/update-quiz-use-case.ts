import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IQuizRepo } from "../config/i-quiz.repo"
import {
  IUpdateQuizUseCase,
  UpdateQuizArgs,
  UpdateQuizResult,
} from "./i-update-quiz-use-case"

@Injectable()
export class UpdateQuizUseCase implements IUpdateQuizUseCase {
  constructor(
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateQuizArgs): Promise<UpdateQuizResult> {
    const existingQuiz = await this.quizRepo.getById({ quizId: args.quizId })
    if (!existingQuiz)
      return Left.create({
        code: "quiz_not_found" as const,
        message: await this.translator.t("common.errors.quiz_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    if (args.label) {
      const alreadyUsedLanguages = existingQuiz.label.map(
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

    if (args.metaTags) {
      const alreadyUsedLanguages = existingQuiz.metaTags.map((metaTag) =>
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

    await this.quizRepo.save({
      createdAt: existingQuiz.createdAt,
      defaultLanguage: args.defaultLanguage || existingQuiz.defaultLanguage,
      deletedAt: existingQuiz.deletedAt,
      difficulty: existingQuiz.difficulty,
      label: args.label || existingQuiz.label,
      metaTags: args.metaTags || existingQuiz.metaTags,
      questionsCount: existingQuiz.questionsCount,
      quizId: args.quizId,
      score: existingQuiz.score,
      slug: args.slug || existingQuiz.slug,
      totalTime: existingQuiz.totalTime,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.quiz_updated_successfully",
      ),
      payload: { quizId: args.quizId },
    })
  }
}
