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
import { IListCompletedQuizSubQuizzesMetadataUseCase } from "./i-list-completed-quiz-sub-quizzes-metadata-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListCompletedQuizSubQuizzesMetadataController {
  constructor(
    @Inject(UseCases.listCompletedQuizSubQuizzesMetadata)
    private readonly listSubQuizzesUseCase: IListCompletedQuizSubQuizzesMetadataUseCase,
  ) {}

  @Get(
    `${Routes.paths}/:pathId/${Routes.quizzes}/:quizId/${Routes.subQuizzesMetadata}`,
  )
  async listSubQuizzesMetadata(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Param("quizId", ValidateMongoId) quizId: string,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const subQuizzesMetadata = await this.listSubQuizzesUseCase.execute({
      pathId,
      quizId,
      studentId,
    })

    if (subQuizzesMetadata.isLeft()) {
      const { code, message, status } = subQuizzesMetadata.error
      throw new HttpException({ code, message }, status)
    }

    return { subQuizzesMetadata: subQuizzesMetadata.value }
  }
}
