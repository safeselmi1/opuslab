import {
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
import { IGetExplorePathUseCase } from "./i-get-explore-path-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class GetExplorePathController {
  constructor(
    @Inject(UseCases.getExplorePath)
    private readonly getExplorePathUseCase: IGetExplorePathUseCase,
  ) {}

  @Get(`${Routes.paths}/:pathId`)
  async getExplorePath(@Param("pathId", ValidateMongoId) pathId: string) {
    const explorePath = await this.getExplorePathUseCase.execute(pathId)

    if (explorePath.isLeft()) {
      const { code, message, status } = explorePath.error
      throw new HttpException({ code, message }, status)
    }

    return { path: explorePath.value }
  }
}
