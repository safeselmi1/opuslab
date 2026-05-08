import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as _ from "lodash"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IChoiceQuestionRepo } from "../../choice_question/config/i-choice-question.repo"
import { ICompletedQuizRepo } from "../../completed_quiz/config/i-completed-quiz.repo"
import { ICompletedSubQuizRepo } from "../../completed_sub_quiz/config/i-completed-sub-quiz.repo"
import { ISubQuizCompletedEvent } from "../../completed_sub_quiz/sub_quiz_completed/sub-quiz-completed.event"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import { TSubQuiz } from "../../sub_quiz_metadata/config/sub-quiz-metadata.domain"
import { ICompletedChoiceQuestionRepo } from "../config/i-completed-choice-question.repo"
import {
  CompleteChoiceQuestionArgs,
  CompleteChoiceQuestionResult,
  ICompleteChoiceQuestionUseCase,
} from "./i-complete-choice-question-use-case"

@Injectable()
export class CompleteChoiceQuestionUseCase
  implements ICompleteChoiceQuestionUseCase
{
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
    @Inject(Events.completedSubQuiz)
    private readonly subQuizCompletedEvent: ISubQuizCompletedEvent,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: CompleteChoiceQuestionArgs,
  ): Promise<CompleteChoiceQuestionResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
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

    const existingQuiz = await this.quizRepo.getById({ quizId: args.quizId })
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

    let isTheRightAnswer = false,
      score = 0,
      status = "skipped"

    if (!args.skipped) {
      isTheRightAnswer = args.studentAnswer
        ? _.isEqual(
            _.sortedUniq(args.studentAnswer),
            _.sortedUniq(existingSubQuiz.correctOptions),
          )
        : false

      score = isTheRightAnswer ? existingSubQuizMetadata.score : 0
      status = isTheRightAnswer ? "correct" : "wrong"
    }

    const studentAnswer =
      status === "skipped" || !args.studentAnswer ? [] : args.studentAnswer

    const completedSubQuizCompletedAt = new Date()
    await this.completedSubQuizRepo.save({
      createdAt:
        existingCompletedSubQuiz?.createdAt || completedSubQuizCompletedAt,
      passedTime: args.skipped ? 0 : args.passedTime,
      path: args.pathId,
      question: existingSubQuiz.choiceQuestionId,
      questionType: TSubQuiz.choiceQuestion,
      quiz: args.quizId,
      score,
      status: status as "correct" | "pending" | "skipped" | "wrong",
      student: args.studentId,
      takenHints: existingCompletedSubQuiz
        ? existingCompletedSubQuiz.takenHints
        : [],
      updatedAt: completedSubQuizCompletedAt,
    })

    await this.completedChoiceQuestionRepo.save({
      choiceQuestion: existingSubQuiz.choiceQuestionId,
      createdAt:
        existingCompletedSubQuiz?.createdAt || completedSubQuizCompletedAt,
      passedTime: args.skipped ? 0 : args.passedTime,
      path: args.pathId,
      quiz: args.quizId,
      score: score,
      status: status as "correct" | "pending" | "skipped" | "wrong",
      student: args.studentId,
      studentAnswer,
      takenHints: existingCompletedSubQuiz
        ? existingCompletedSubQuiz.takenHints
        : [],
      updatedAt: completedSubQuizCompletedAt,
    })

    await this.subQuizCompletedEvent.newCompletedSubQuiz(args)

    return Right.create(
      isTheRightAnswer
        ? { isValidResponse: true }
        : {
            expectedResponse: existingSubQuiz.correctOptions,
            isValidResponse: false,
            studentAnswer,
          },
    )
  }
}
