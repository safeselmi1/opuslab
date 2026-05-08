import {
  Body,
  Controller,
  HttpStatus,
  Inject,
  Param,
  Post,
  Res,
  UseGuards,
} from "@nestjs/common"
import { HttpException } from "@nestjs/common/exceptions"
import { Response } from "express"

import { ConfirmedGuard } from "../../../common/confirmed.guard"
import { RoleGuard } from "../../../common/role.guard"
import { ValidateMongoId } from "../../../common/validate-mongo-id.pipe"
import { Role, Routes, UseCases } from "../../../utils/constants"
import { CreatePathItemArgs } from "./create-path-item-args"
import { ICreatePathItemUseCase } from "./i-create-path-item-use-case"

@Controller(Routes.paths)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.content_creator))
export class CreatePathItemController {
  constructor(
    @Inject(UseCases.createPathItem)
    private readonly createPathItemUseCase: ICreatePathItemUseCase,
  ) {}

  @Post(`:pathId/${Routes.pathItems}`)
  async createPathItem(
    @Body() args: CreatePathItemArgs,
    @Param("pathId", ValidateMongoId) pathId: string,
    @Res() res: Response,
  ) {
    const createdPathItem = await this.createPathItemUseCase.execute({
      ...args,
      pathId,
    })

    if (createdPathItem.isLeft()) {
      const { code, message, status } = createdPathItem.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(createdPathItem.value)
  }
}
