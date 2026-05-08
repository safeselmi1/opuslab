import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ISuperSkillRepo } from "../../super_skill/config/i-super-skill.repo"
import { SuperSkill } from "../../super_skill/config/super-skill.domain"
import { SuperSkillDTO } from "../../super_skill/config/super-skill.dto"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetSuperSkillMetadataArgs,
  GetSuperSkillMetadataResult,
  IGetSuperSkillMetadataUseCase,
} from "./i-get-super-skill-metadata-use-case"

@Injectable()
export class GetSuperSkillMetadataUseCase
  implements IGetSuperSkillMetadataUseCase
{
  constructor(
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    @Inject(Mappers.superSkill)
    private readonly superSkillMapper: IMapper<SuperSkill, SuperSkillDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetSuperSkillMetadataArgs,
  ): Promise<GetSuperSkillMetadataResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSuperSkill = await this.superSkillRepo.getById({
      language: existingUser.preferredLanguage,
      superSkillId: args.superSkillId,
    })

    if (!existingSuperSkill)
      return Left.create({
        code: "super_skill_not_found" as const,
        message: await this.translator.t("common.errors.super_skill_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedSuperSkill = this.superSkillMapper.toDTO(existingSuperSkill)
    return Right.create({ ...mappedSuperSkill, contentFileURL: undefined })
  }
}
