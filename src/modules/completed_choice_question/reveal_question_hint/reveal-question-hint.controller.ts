import {
  Body,
  Controller,
  HttpException,
  Inject,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IRevealQuestionHintUseCase } from "./i-reveal-question-hint-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class RevealQuestionHintController {
  constructor(
    @Inject(UseCases.revealQuestionHint)
    private readonly revealQuestionHintUseCase: IRevealQuestionHintUseCase,
  ) {}

  @Post(
    `${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.choiceQuestions}/:questionId/${Routes.hints}`,
  )
  async revealQuestionHint(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Param("questionId", ValidateMongoId) questionId: string,
  ) {
    const revealedQuestionHint = await this.revealQuestionHintUseCase.execute({
      pathId,
      questionId,
      quizId,
      studentId,
    })

    if (revealedQuestionHint.isLeft()) {
      const { code, message, status } = revealedQuestionHint.error
      throw new HttpException({ code, message }, status)
    }

    return revealedQuestionHint.value
  }
}
