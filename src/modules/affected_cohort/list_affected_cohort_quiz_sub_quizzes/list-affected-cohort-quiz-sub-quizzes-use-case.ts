import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { IMapper } from "src/common/mapper"
import { Translator } from "src/modules/translator/translator.service"
import { Mappers, Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import { SubQuizMetadata } from "../../sub_quiz_metadata/config/sub-quiz-metadata.domain"
import { SubQuizMetadataDTO } from "../../sub_quiz_metadata/config/sub-quiz-metadata.dto"
import {
  IListAffectedCohortQuizSubQuizzesUseCase,
  ListAffectedCohortQuizSubQuizzesArgs,
  ListAffectedCohortQuizSubQuizzesResult,
} from "./i-list-affected-cohort-quiz-sub-quizzes-use-case"

@Injectable()
export class ListAffectedCohortQuizSubQuizzesUseCase
  implements IListAffectedCohortQuizSubQuizzesUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.subQuizMetadata)
    private readonly subQuizMetadataRepo: ISubQuizMetadataRepo,
    @Inject(Mappers.subQuizMetadata)
    private readonly subQuizMetadataMapper: IMapper<
      SubQuizMetadata,
      SubQuizMetadataDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListAffectedCohortQuizSubQuizzesArgs,
  ): Promise<ListAffectedCohortQuizSubQuizzesResult> {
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

    const existingSubQuizzes = await this.subQuizMetadataRepo.listByQuizId(
      args.quizId,
    )

    const mappedSubQuizzes = existingSubQuizzes.map(
      this.subQuizMetadataMapper.toDTO,
    )

    return Right.create(mappedSubQuizzes)
  }
}
