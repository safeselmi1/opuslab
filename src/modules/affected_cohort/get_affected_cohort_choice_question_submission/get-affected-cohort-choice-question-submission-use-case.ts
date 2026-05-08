import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { IMapper } from "src/common/mapper"
import { Translator } from "src/modules/translator/translator.service"
import { Mappers, Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { IChoiceQuestionRepo } from "../../choice_question/config/i-choice-question.repo"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { CompletedChoiceQuestion } from "../../completed_choice_question/config/completed-choice-question.domain"
import { CompletedChoiceQuestionDTO } from "../../completed_choice_question/config/completed-choice-question.dto"
import { ICompletedChoiceQuestionRepo } from "../../completed_choice_question/config/i-completed-choice-question.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import {
  GetAffectedCohortChoiceQuestionSubmissionArgs,
  GetAffectedCohortChoiceQuestionSubmissionResult,
  IGetAffectedCohortChoiceQuestionSubmissionUseCase,
} from "./i-get-affected-cohort-choice-question-submission-use-case"

@Injectable()
export class GetAffectedCohortChoiceQuestionSubmissionUseCase
  implements IGetAffectedCohortChoiceQuestionSubmissionUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.choiceQuestion)
    private readonly choiceQuestionRepo: IChoiceQuestionRepo,
    @Inject(Repos.subQuizMetadata)
    private readonly subQuizMetadataRepo: ISubQuizMetadataRepo,
    @Inject(Repos.completedChoiceQuestion)
    private readonly completedChoiceQuestionRepo: ICompletedChoiceQuestionRepo,
    @Inject(Mappers.completedChoiceQuestion)
    private readonly completedChoiceQuestionMapper: IMapper<
      CompletedChoiceQuestion,
      CompletedChoiceQuestionDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortChoiceQuestionSubmissionArgs,
  ): Promise<GetAffectedCohortChoiceQuestionSubmissionResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCohortInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingCohortInstructor)
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t("common.errors.not_cohort_instructor"),
        status: HttpStatus.FORBIDDEN,
      })

    const existingPath = await this.pathRepo.getById({
      pathId: existingCohort.path,
    })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.quizId,
      pathId: existingCohort.path,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t("common.errors.entity_not_in_path"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingQuiz = await this.quizRepo.getById({ quizId: args.quizId })

    if (!existingQuiz)
      return Left.create({
        code: "quiz_not_found" as const,
        message: await this.translator.t("common.errors.quiz_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSubQuizMetadata = await this.subQuizMetadataRepo.get({
      questionId: args.choiceQuestionId,
      quizId: args.quizId,
    })

    if (!existingSubQuizMetadata)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t("common.errors.sub_quiz_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingChoiceQuestion = await this.choiceQuestionRepo.get({
      questionId: args.choiceQuestionId,
    })

    if (!existingChoiceQuestion)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t("common.errors.sub_quiz_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCompletedChoiceQuestion =
      await this.completedChoiceQuestionRepo.get({
        pathId: existingCohort.path,
        questionId: args.choiceQuestionId,
        quizId: args.quizId,
        studentId: args.studentId,
      })

    if (!existingCompletedChoiceQuestion)
      return Left.create({
        code: "sub_quiz_not_started" as const,
        message: await this.translator.t("common.errors.sub_quiz_not_started"),
        status: HttpStatus.BAD_REQUEST,
      })

    const mappedCompletedChoiceQuestion =
      this.completedChoiceQuestionMapper.toDTO(existingCompletedChoiceQuestion)

    return Right.create(mappedCompletedChoiceQuestion)
  }
}
