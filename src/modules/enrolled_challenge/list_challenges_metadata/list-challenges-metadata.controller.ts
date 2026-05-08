import { Body, Controller, Get, Inject, Query, UseGuards } from "@nestjs/common"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IListChallengesMetadataUseCase } from "./i-list-challenges-metadata-use-case"
import { ListChallengesMetadataQuery } from "./list-challenges-metadata-query"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class ListChallengesMetadataController {
  constructor(
    @Inject(UseCases.listChallengesMetadata)
    private readonly listChallengesMetadataUseCase: IListChallengesMetadataUseCase,
  ) {}

  @Get(`${Routes.challenges}/${Routes.metadata}`)
  async listChallengesMetadata(
    @Query() query: ListChallengesMetadataQuery,
    @Body("userId", ValidateMongoId) studentId: string,
  ) {
    const challengesMetadata = await this.listChallengesMetadataUseCase.execute(
      { ...query, studentId },
    )

    if (challengesMetadata.isRight())
      return { challengesMetadata: challengesMetadata.value }
  }
}
