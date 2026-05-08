import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { ISuperSkillRepo } from "../../super_skill/config/i-super-skill.repo"
import { SuperSkill } from "../../super_skill/config/super-skill.domain"
import { SuperSkillDTO } from "../../super_skill/config/super-skill.dto"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ICompletedSuperSkillRepo } from "../config/i-completed-super-skill.repo"
import {
  GetSuperSkillArgs,
  GetSuperSkillResult,
  IGetSuperSkillDetailsUseCase,
} from "./i-get-super-skill-details-use-case"

@Injectable()
export class GetSuperSkillDetailsUseCase
  implements IGetSuperSkillDetailsUseCase
{
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedSuperSkill)
    private readonly completedSuperSkillRepo: ICompletedSuperSkillRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    @Inject(Mappers.superSkill)
    private readonly superSkillMapper: IMapper<SuperSkill, SuperSkillDTO>,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetSuperSkillArgs): Promise<GetSuperSkillResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t("common.errors.path_not_enrolled"),
        status: HttpStatus.BAD_REQUEST,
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

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.superSkillId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t(
          "common.errors.super_skill_not_in_path",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedSuperSkill = await this.completedSuperSkillRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
      superSkillId: args.superSkillId,
    })

    if (!existingCompletedSuperSkill)
      return Left.create({
        code: "super_skill_not_started" as const,
        message: await this.translator.t(
          "common.errors.super_skill_not_started",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const mappedSuperSkill = this.superSkillMapper.toDTO(existingSuperSkill)
    return Right.create(mappedSuperSkill)
  }
}
