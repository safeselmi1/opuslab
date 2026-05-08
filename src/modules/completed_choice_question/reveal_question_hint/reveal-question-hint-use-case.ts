import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChoiceQuestionRepo } from "../../choice_question/config/i-choice-question.repo"
import { ICompletedQuizRepo } from "../../completed_quiz/config/i-completed-quiz.repo"
import { ICompletedSubQuizRepo } from "../../completed_sub_quiz/config/i-completed-sub-quiz.repo"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import { TSubQuiz } from "../../sub_quiz_metadata/config/sub-quiz-metadata.domain"
import { ICompletedChoiceQuestionRepo } from "../config/i-completed-choice-question.repo"
import {
  IRevealQuestionHintUseCase,
  RevealQuestionHintArgs,
  RevealQuestionHintResult,
} from "./i-reveal-question-hint-use-case"

@Injectable()
export class RevealQuestionHintUseCase implements IRevealQuestionHintUseCase {
  constructor(
    @Inject(Repos.completedChoiceQuestion)
    private readonly completedChoiceQuestionRepo: ICompletedChoiceQuestionRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.choiceQuestion)
    private readonly choiceQuestionRepo: IChoiceQuestionRepo,
    @Inject(Repos.subQuizMetadata)
    private readonly subQuizMetadataRepo: ISubQuizMetadataRepo,
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedQuiz)
    private readonly completedQuizRepo: ICompletedQuizRepo,
    @Inject(Repos.completedSubQuiz)
    private readonly completedSubQuizRepo: ICompletedSubQuizRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: RevealQuestionHintArgs,
  ): Promise<RevealQuestionHintResult> {
    const existingPath = await this.pathRepo.getById({
      pathId: args.pathId,
    })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t(
          "common.errors.path_not_enrolled_generic",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingQuiz = await this.quizRepo.getById({
      quizId: args.quizId,
    })

    if (!existingQuiz)
      return Left.create({
        code: "quiz_not_found" as const,
        message: await this.translator.t("common.errors.quiz_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.quizId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t("common.errors.entity_not_in_path"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedQuiz = await this.completedQuizRepo.get({
      pathId: args.pathId,
      quizId: args.quizId,
      studentId: args.studentId,
    })

    if (!existingCompletedQuiz)
      return Left.create({
        code: "quiz_not_started" as const,
        message: await this.translator.t("common.errors.quiz_not_started"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingSubQuiz = await this.choiceQuestionRepo.get({
      questionId: args.questionId,
    })

    if (!existingSubQuiz)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t(
          "common.errors.sub_quiz_not_found_generic",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSubQuizMetadata = await this.subQuizMetadataRepo.get({
      questionId: args.questionId,
      quizId: args.quizId,
    })

    if (!existingSubQuizMetadata)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t(
          "common.errors.sub_quiz_not_found_generic",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCompletedSubQuiz = await this.completedChoiceQuestionRepo.get(
      {
        pathId: args.pathId,
        questionId: args.questionId,
        quizId: args.quizId,
        studentId: args.studentId,
      },
    )

    if (
      existingCompletedSubQuiz &&
      existingCompletedSubQuiz.status !== "pending"
    )
      return Left.create({
        code: "sub_quiz_answered" as const,
        message: await this.translator.t("common.errors.sub_quiz_answered"),
        status: HttpStatus.BAD_REQUEST,
      })

    if (
      existingCompletedSubQuiz &&
      existingCompletedSubQuiz.takenHints.length ===
        existingSubQuiz.hints.length
    )
      return Left.create({
        code: "all_hints_revealed" as const,
        message: await this.translator.t("common.errors.all_hints_revealed"),
        status: HttpStatus.BAD_REQUEST,
      })

    const takenHints = existingCompletedSubQuiz
      ? existingCompletedSubQuiz.takenHints
      : []

    const tobeRevealedHintIndex = existingSubQuiz.hints
      .map((hint, index) => (takenHints.includes(index) ? null : index))
      .filter((hintIndex) => hintIndex !== null)[0]

    if (
      existingEnrolledPath.score <
      existingSubQuiz.hints[tobeRevealedHintIndex].requiredScore
    )
      return Left.create({
        code: "score_insufficient" as const,
        message: await this.translator.t("common.errors.score_insufficient"),
        status: HttpStatus.BAD_REQUEST,
      })

    const completedSubQuizCreatedAt = new Date()
    await this.completedSubQuizRepo.save({
      createdAt: completedSubQuizCreatedAt,
      passedTime: 0,
      path: args.pathId,
      question: existingSubQuiz.choiceQuestionId,
      questionType: TSubQuiz.choiceQuestion,
      quiz: args.quizId,
      score: 0,
      status: "pending",
      student: args.studentId,
      takenHints: [...takenHints, tobeRevealedHintIndex],
      updatedAt: completedSubQuizCreatedAt,
    })

    const createdAt = new Date()
    await this.completedChoiceQuestionRepo.save({
      choiceQuestion: existingSubQuiz.choiceQuestionId,
      createdAt,
      passedTime: 0,
      path: args.pathId,
      quiz: args.quizId,
      score: 0,
      status: "pending",
      student: args.studentId,
      studentAnswer: [],
      takenHints: [...takenHints, tobeRevealedHintIndex],
      updatedAt: createdAt,
    })

    await this.eventHub.send({
      activity: "take-question-hint",
      createdAt: new Date(),
      payload: {
        pathId: args.pathId,
        questionId: args.questionId,
        quizId: args.quizId,
        requestedAt: createdAt,
        studentId: args.studentId,
        tobeRevealedHintIndex,
      },
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.question_hint_revealed"),
      payload: {
        pathId: args.pathId,
        questionId: args.questionId,
        quizId: args.quizId,
        tobeRevealedHintIndex,
      },
    })
  }
}
