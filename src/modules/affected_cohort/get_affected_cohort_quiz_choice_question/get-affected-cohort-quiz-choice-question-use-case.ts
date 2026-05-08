import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { IMapper } from "src/common/mapper"
import { Translator } from "src/modules/translator/translator.service"
import { Mappers, Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { ChoiceQuestion } from "../../choice_question/config/choice-question.domain"
import { ChoiceQuestionDTO } from "../../choice_question/config/choice-question.dto"
import { IChoiceQuestionRepo } from "../../choice_question/config/i-choice-question.repo"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetAffectedCohortQuizChoiceQuestionArgs,
  GetAffectedCohortQuizChoiceQuestionResult,
  IGetAffectedCohortQuizChoiceQuestionUseCase,
} from "./i-get-affected-cohort-quiz-choice-question-use-case"

@Injectable()
export class GetAffectedCohortQuizChoiceQuestionUseCase
  implements IGetAffectedCohortQuizChoiceQuestionUseCase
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
    @Inject(Mappers.choiceQuestion)
    private readonly choiceQuestionMapper: IMapper<
      ChoiceQuestion,
      ChoiceQuestionDTO
    >,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortQuizChoiceQuestionArgs,
  ): Promise<GetAffectedCohortQuizChoiceQuestionResult> {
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

    const existingUser = await this.userRepo.getById(args.instructorId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.instructor_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPath = await this.pathRepo.getById({
      language: existingUser.preferredLanguage,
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

    const existingQuiz = await this.quizRepo.getById({
      language: existingUser.preferredLanguage,
      quizId: args.quizId,
    })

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
      language: existingUser.preferredLanguage,
      questionId: args.choiceQuestionId,
    })

    if (!existingChoiceQuestion)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t("common.errors.sub_quiz_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedChoiceQuestion = this.choiceQuestionMapper.toDTO(
      existingChoiceQuestion,
    )

    return Right.create(mappedChoiceQuestion)
  }
}
