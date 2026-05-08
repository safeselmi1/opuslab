import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChoiceQuestionRepo } from "../config/i-choice-question.repo"
import {
  IUpdateChoiceQuestionUseCase,
  UpdateChoiceQuestionArgs,
  UpdateChoiceQuestionResult,
} from "./i-update-choice-question-use-case"

@Injectable()
export class UpdateChoiceQuestionUseCase
  implements IUpdateChoiceQuestionUseCase
{
  constructor(
    @Inject(Repos.choiceQuestion)
    private readonly choiceQuestionRepo: IChoiceQuestionRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: UpdateChoiceQuestionArgs,
  ): Promise<UpdateChoiceQuestionResult> {
    const existingSubQuiz = await this.choiceQuestionRepo.get({
      questionId: args.questionId,
    })

    if (!existingSubQuiz)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t(
          "common.errors.choice_question_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    if (args.headline) {
      const alreadyUsedLanguages = existingSubQuiz.headline.map(
        (headline) => headline.language,
      )

      const providedLanguages = args.headline.map(
        (headline) => headline.language,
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

    if (args.correctAnswerFeedback) {
      const alreadyUsedLanguages = existingSubQuiz.correctAnswerFeedback.map(
        (correctAnswerFeedback) => correctAnswerFeedback.language,
      )

      const providedLanguages = args.correctAnswerFeedback.map(
        (correctAnswerFeedback) => correctAnswerFeedback.language,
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

    if (args.wrongAnswerFeedback) {
      const alreadyUsedLanguages = existingSubQuiz.wrongAnswerFeedback.map(
        (wrongAnswerFeedback) => wrongAnswerFeedback.language,
      )

      const providedLanguages = args.wrongAnswerFeedback.map(
        (correctAnswerFeedback) => correctAnswerFeedback.language,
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

    if (args.options) {
      const alreadyUsedLanguages = existingSubQuiz.options.map((metaTag) =>
        metaTag.map((translation) => translation.language),
      )

      const providedLanguages = args.options.map((metaTag) =>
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

    if (args.metaTags) {
      const alreadyUsedLanguages = existingSubQuiz.metaTags.map((metaTag) =>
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

    if (args.hints) {
      const alreadyUsedLanguages = existingSubQuiz.hints.map((hint) =>
        hint.details.map((translation) => translation.language),
      )

      const providedLanguages = args.hints.map((hint) =>
        hint.details.map((translation) => translation.language),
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

    await this.choiceQuestionRepo.save({
      choiceQuestionId: args.questionId,
      correctAnswerFeedback:
        args.correctAnswerFeedback || existingSubQuiz.correctAnswerFeedback,
      correctOptions: args.correctOptions || existingSubQuiz.correctOptions,
      createdAt: existingSubQuiz.createdAt,
      defaultLanguage: args.defaultLanguage || existingSubQuiz.defaultLanguage,
      deletedAt: existingSubQuiz.deletedAt,
      difficulty: args.difficulty || existingSubQuiz.difficulty,
      estimatedTime: args.estimatedTime || existingSubQuiz.estimatedTime,
      headline: args.headline || existingSubQuiz.headline,
      hints: args.hints || existingSubQuiz.hints,
      metaTags: args.metaTags || existingSubQuiz.metaTags,
      options: args.options || existingSubQuiz.options,
      score: args.score || existingSubQuiz.score,
      updatedAt: new Date(),
      wrongAnswerFeedback:
        args.wrongAnswerFeedback || existingSubQuiz.wrongAnswerFeedback,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.choice_question_updated_successfully",
      ),
      payload: { questionId: args.questionId },
    })
  }
}
