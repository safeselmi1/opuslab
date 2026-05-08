import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICompletedQuizRepo } from "../../completed_quiz/config/i-completed-quiz.repo"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { ISubQuizMetadataRepo } from "../../sub_quiz_metadata/config/i-sub-quiz-metadata.repo"
import { SubQuizMetadata } from "../../sub_quiz_metadata/config/sub-quiz-metadata.domain"
import { SubQuizMetadataDTO } from "../../sub_quiz_metadata/config/sub-quiz-metadata.dto"
import {
  IListCompletedQuizSubQuizzesMetadataUseCase,
  ListSubQuizzesMetadataArgs,
  ListSubQuizzesMetadataResult,
} from "./i-list-completed-quiz-sub-quizzes-metadata-use-case"

@Injectable()
export class ListCompletedQuizSubQuizzesMetadataUseCase
  implements IListCompletedQuizSubQuizzesMetadataUseCase
{
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedQuiz)
    private readonly completedQuizRepo: ICompletedQuizRepo,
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
    args: ListSubQuizzesMetadataArgs,
  ): Promise<ListSubQuizzesMetadataResult> {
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

    const subQuizzesMetadata = await this.subQuizMetadataRepo.listByQuizId(
      args.quizId,
    )

    const mappedSubQuizzesMetadata = subQuizzesMetadata.map(
      this.subQuizMetadataMapper.toDTO,
    )
    return Right.create(mappedSubQuizzesMetadata)
  }
}
