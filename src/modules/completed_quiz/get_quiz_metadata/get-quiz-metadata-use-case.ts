import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IQuizRepo } from "../../quiz/config/i-quiz.repo"
import { Quiz } from "../../quiz/config/quiz.domain"
import { QuizDTO } from "../../quiz/config/quiz.dto"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetQuizMetadataArgs,
  GetQuizMetadataResult,
  IGetQuizMetadataUseCase,
} from "./i-get-quiz-metadata-use-case"

@Injectable()
export class GetQuizMetadataUseCase implements IGetQuizMetadataUseCase {
  constructor(
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Mappers.quiz) private readonly quizMapper: IMapper<Quiz, QuizDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetQuizMetadataArgs): Promise<GetQuizMetadataResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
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

    const mappedQuiz = this.quizMapper.toDTO(existingQuiz)
    return Right.create(mappedQuiz)
  }
}
