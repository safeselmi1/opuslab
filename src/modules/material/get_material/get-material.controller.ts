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
import { IGetMaterialUseCase } from "./i-get-material-use-case"

@Controller(Routes.cohorts)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.admin))
export class GetMaterialController {
  constructor(
    @Inject(UseCases.getMaterial)
    private readonly getMaterialUseCase: IGetMaterialUseCase,
  ) {}

  @Get(`:cohortId/${Routes.materials}/:materialId`)
  async getMaterial(
    @Param("cohortId", ValidateMongoId) cohortId: string,
    @Param("materialId", ValidateMongoId) materialId: string,
  ) {
    const material = await this.getMaterialUseCase.execute({
      cohortId,
      materialId,
    })

    if (material.isLeft()) {
      const { code, message, status } = material.error
      throw new HttpException({ code, message }, status)
    }

    return { material: material.value }
  }
}
