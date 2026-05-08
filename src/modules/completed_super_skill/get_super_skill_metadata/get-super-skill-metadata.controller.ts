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
import { IGetSuperSkillMetadataUseCase } from "./i-get-super-skill-metadata-use-case"

@Controller(Routes.explore)
@UseGuards(new ConfirmedGuard())
@UseGuards(RoleGuard(Role.student))
export class CompletedSuperSkillController {
  constructor(
    @Inject(UseCases.getSuperSkillMetadata)
    private readonly getSuperSkillMetadataUseCase: IGetSuperSkillMetadataUseCase,
  ) {}

  @Get(`${Routes.superSkills}/:superSkillId/${Routes.metadata}`)
  async getSuperSkillMetadata(
    @Body("userId", ValidateMongoId) studentId: string,
    @Param("superSkillId", ValidateMongoId) superSkillId: string,
  ) {
    const superSkillMetadata = await this.getSuperSkillMetadataUseCase.execute({
      studentId,
      superSkillId,
    })

    if (superSkillMetadata.isLeft()) {
      const { code, message, status } = superSkillMetadata.error
      throw new HttpException({ code, message }, status)
    }

    return { superSkillMetadata: superSkillMetadata.value }
  }
}
