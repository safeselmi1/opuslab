import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ChoiceQuestion } from "../../choice_question/config/choice-question.domain"
import { ChoiceQuestionDTO } from "../../choice_question/config/choice-question.dto"
import { IChoiceQuestionRepo } from "../../choice_question/config/i-choice-question.repo"
import { ICompletedQuizRepo } from "../../completed_quiz/config/i-completed-quiz.repo"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ICompletedChoiceQuestionRepo } from "../config/i-completed-choice-question.repo"
import {
  GetChoiceQuestionDetailsArgs,
  GetChoiceQuestionDetailsResult,
  IGetChoiceQuestionDetailsUseCase,
} from "./i-get-choice-question-details-use-case"

@Injectable()
export class GetChoiceQuestionDetailsUseCase
  implements IGetChoiceQuestionDetailsUseCase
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
    @Inject(Mappers.choiceQuestion)
    private readonly choiceQuestionMapper: IMapper<
      ChoiceQuestion,
      ChoiceQuestionDTO
    >,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetChoiceQuestionDetailsArgs,
  ): Promise<GetChoiceQuestionDetailsResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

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

    const existingSubQuiz = await this.choiceQuestionRepo.get({
      language: existingUser.preferredLanguage,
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

    const existingCompletedSubQuiz = await this.completedChoiceQuestionRepo.get(
      {
        pathId: args.pathId,
        questionId: args.questionId,
        quizId: args.quizId,
        studentId: args.studentId,
      },
    )

    const mappedChoiceQuestion =
      this.choiceQuestionMapper.toDTO(existingSubQuiz)

    const takenHints = existingCompletedSubQuiz?.takenHints
      ? existingCompletedSubQuiz.takenHints
      : []

    return Right.create({
      ...mappedChoiceQuestion,
      correctAnswerFeedback:
        existingCompletedSubQuiz &&
        existingCompletedSubQuiz.status === "correct"
          ? mappedChoiceQuestion.correctAnswerFeedback
          : undefined,
      correctOptions: existingCompletedSubQuiz
        ? mappedChoiceQuestion.correctOptions
        : undefined,
      hints: mappedChoiceQuestion.hints.filter((hint, index) =>
        takenHints.includes(index),
      ),
      wrongAnswerFeedback:
        existingCompletedSubQuiz && existingCompletedSubQuiz.status === "wrong"
          ? mappedChoiceQuestion.wrongAnswerFeedback
          : undefined,
    })
  }
}
