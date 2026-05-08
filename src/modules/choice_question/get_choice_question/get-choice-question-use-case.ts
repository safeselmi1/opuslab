import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ChoiceQuestion } from "../config/choice-question.domain"
import { ChoiceQuestionDTO } from "../config/choice-question.dto"
import { IChoiceQuestionRepo } from "../config/i-choice-question.repo"
import {
  GetChoiceQuestionResult,
  IGetChoiceQuestionUseCase,
} from "./i-get-choice-question-use-case"

@Injectable()
export class GetChoiceQuestionUseCase implements IGetChoiceQuestionUseCase {
  constructor(
    @Inject(Repos.choiceQuestion)
    private readonly choiceQuestionRepo: IChoiceQuestionRepo,
    @Inject(Mappers.choiceQuestion)
    private readonly choiceQuestionMapper: IMapper<
      ChoiceQuestion,
      ChoiceQuestionDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(questionId: string): Promise<GetChoiceQuestionResult> {
    const existingSubQuiz = await this.choiceQuestionRepo.get({ questionId })

    if (!existingSubQuiz)
      return Left.create({
        code: "sub_quiz_not_found" as const,
        message: await this.translator.t(
          "common.errors.choice_question_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedChoiceQuestion =
      this.choiceQuestionMapper.toDTO(existingSubQuiz)
    return Right.create(mappedChoiceQuestion)
  }
}
