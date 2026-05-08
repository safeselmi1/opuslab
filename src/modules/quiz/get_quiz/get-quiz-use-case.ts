import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IQuizRepo } from "../config/i-quiz.repo"
import { Quiz } from "../config/quiz.domain"
import { QuizDTO } from "../config/quiz.dto"
import { GetQuizResult, IGetQuizUseCase } from "./i-get-quiz-use-case"

@Injectable()
export class GetQuizUseCase implements IGetQuizUseCase {
  constructor(
    @Inject(Mappers.quiz) private readonly quizMapper: IMapper<Quiz, QuizDTO>,
    @Inject(Repos.quiz) private readonly quizRepo: IQuizRepo,
    private readonly translator: Translator,
  ) {}

  async execute(quizId: string): Promise<GetQuizResult> {
    const existingQuiz = await this.quizRepo.getById({ quizId })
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
