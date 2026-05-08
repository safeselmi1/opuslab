import {
  Body,
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  UseGuards,
} from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IGetQuizMetadataUseCase } from "./i-get-quiz-metadata-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedQuizController {
  constructor(
    @Inject(UseCases.getQuizMetadata)
    private readonly getQuizMetadataUseCase: IGetQuizMetadataUseCase,
  ) {}

  @Get(`${Routes.quizzes}/:quizId/${Routes.metadata}`)
  async getQuizMetadata(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
  ) {
    const quizMetadata = await this.getQuizMetadataUseCase.execute({
      quizId,
      studentId,
    })

    if (quizMetadata.isLeft()) {
      const { code, message, status } = quizMetadata.error
      throw new HttpException({ code, message }, status)
    }

    return { quizMetadata: quizMetadata.value }
  }
}
