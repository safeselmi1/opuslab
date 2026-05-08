import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { CompletedQuiz } from "../config/completed-quiz.domain"
import { CompletedQuizDTO } from "../config/completed-quiz.dto"
import { ICompletedQuizRepo } from "../config/i-completed-quiz.repo"
import {
  GetCompletedQuizArgs,
  GetCompletedQuizResult,
  IGetCompletedQuizUseCase,
} from "./i-get-completed-quiz-use-case"

@Injectable()
export class GetCompletedQuizUseCase implements IGetCompletedQuizUseCase {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedQuiz)
    private readonly completedQuizRepo: ICompletedQuizRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Mappers.completedQuiz)
    private readonly completedQuizMapper: IMapper<
      CompletedQuiz,
      CompletedQuizDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetCompletedQuizArgs): Promise<GetCompletedQuizResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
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

    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t("common.errors.path_not_enrolled"),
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

    const mappedCompletedQuiz = this.completedQuizMapper.toDTO(
      existingCompletedQuiz,
    )

    return Right.create(mappedCompletedQuiz)
  }
}
