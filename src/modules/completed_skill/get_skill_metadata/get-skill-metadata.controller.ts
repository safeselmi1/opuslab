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
import { IGetSkillMetadataUseCase } from "./i-get-skill-metadata-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSkillController {
  constructor(
    @Inject(UseCases.getSkillMetadata)
    private readonly getSkillMetadataUseCase: IGetSkillMetadataUseCase,
  ) {}

  @Get(`${Routes.skills}/:skillId/metadata`)
  async getSkillMetadata(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("skillId", ValidateMongoId) skillId: string,
  ) {
    const skillMetadata = await this.getSkillMetadataUseCase.execute({
      skillId,
      studentId,
    })

    if (skillMetadata.isLeft()) {
      const { code, message, status } = skillMetadata.error
      throw new HttpException({ code, message }, status)
    }

    return { skillMetadata: skillMetadata.value }
  }
}
