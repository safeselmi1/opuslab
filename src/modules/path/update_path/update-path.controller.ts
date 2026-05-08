import { Body, Controller, Inject, Param, Put, UseGuards } from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { IUpdatePathUseCase } from "./i-update-path-use-case"
import { UpdatePathArgs } from "./update-path-args"

@Controller(Routes.paths)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class UpdatePathController {
  constructor(
    @Inject(UseCases.updatePath)
    private readonly updatePathUseCase: IUpdatePathUseCase,
  ) {}

  @Put(":pathId")
  async updatePath(
    @Param("pathId", ValidateMongoId) pathId: string,
    @Body() args: UpdatePathArgs,
  ) {
    const updatedPath = await this.updatePathUseCase.execute({
      pathId,
      ...args,
    })

    if (updatedPath.isLeft()) {
      const { code, message, status } = updatedPath.error
      throw new HttpException({ code, message }, status)
    }

    return updatedPath.value
  }
}
