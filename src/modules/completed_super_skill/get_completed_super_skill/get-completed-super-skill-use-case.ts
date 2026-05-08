import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { ISuperSkillRepo } from "../../super_skill/config/i-super-skill.repo"
import { CompletedSuperSkill } from "../config/completed-super-skill.domain"
import { CompletedSuperSkillDTO } from "../config/completed-super-skill.dto"
import { ICompletedSuperSkillRepo } from "../config/i-completed-super-skill.repo"
import {
  GetCompletedSuperSkillArgs,
  GetCompletedSuperSkillResult,
  IGetCompletedSuperSkillUseCase,
} from "./i-get-completed-super-skill-use-case"

@Injectable()
export class GetCompletedSuperSkillUseCase
  implements IGetCompletedSuperSkillUseCase
{
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedSuperSkill)
    private readonly completedSuperSkillRepo: ICompletedSuperSkillRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.superSkill) private readonly superSkillRepo: ISuperSkillRepo,
    @Inject(Mappers.completedSuperSkill)
    private readonly completedSuperSkillMapper: IMapper<
      CompletedSuperSkill,
      CompletedSuperSkillDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetCompletedSuperSkillArgs,
  ): Promise<GetCompletedSuperSkillResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingSuperSkill = await this.superSkillRepo.getById({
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

    const mappedCompletedSuperSkill = this.completedSuperSkillMapper.toDTO(
      existingCompletedSuperSkill,
    )

    return Right.create(mappedCompletedSuperSkill)
  }
}
