import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { ISkillRepo } from "../../skill/config/i-skill.repo"
import { Skill } from "../../skill/config/skill.domain"
import { SkillDTO } from "../../skill/config/skill.dto"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ICompletedSkillRepo } from "../config/i-completed-skill.repo"
import {
  GetSkillArgs,
  GetSkillResult,
  IGetSkillDetailsUseCase,
} from "./i-get-skill-details-use-case"

@Injectable()
export class GetSkillDetailsUseCase implements IGetSkillDetailsUseCase {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedSkill)
    private readonly completedSkillRepo: ICompletedSkillRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.skill) private readonly skillRepo: ISkillRepo,
    @Inject(Mappers.skill)
    private readonly skillMapper: IMapper<Skill, SkillDTO>,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetSkillArgs): Promise<GetSkillResult> {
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

    const existingSkill = await this.skillRepo.getById({
      language: existingUser.preferredLanguage,
      skillId: args.skillId,
    })

    if (!existingSkill)
      return Left.create({
        code: "skill_not_found" as const,
        message: await this.translator.t("common.errors.skill_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.skillId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t("common.errors.skill_not_in_path"),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedSkill = await this.completedSkillRepo.get({
      pathId: args.pathId,
      skillId: args.skillId,
      studentId: args.studentId,
    })

    if (!existingCompletedSkill)
      return Left.create({
        code: "skill_not_started" as const,
        message: await this.translator.t("common.errors.skill_not_started"),
        status: HttpStatus.BAD_REQUEST,
      })

    const mappedSkill = this.skillMapper.toDTO(existingSkill)
    return Right.create(mappedSkill)
  }
}
