import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Checkpoint } from "../../checkpoint/config/checkpoint.domain"
import { CheckpointDTO } from "../../checkpoint/config/checkpoint.dto"
import { ICheckpointRepo } from "../../checkpoint/config/i-checkpoint.repo"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetAffectedCohortMaterialDetailsArgs,
  GetAffectedCohortMaterialDetailsResult,
  IGetAffectedCohortMaterialDetailsUseCase,
} from "./i-get-affected-cohort-material-details-use-case"

@Injectable()
export class GetAffectedCohortMaterialDetailsUseCase
  implements IGetAffectedCohortMaterialDetailsUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Mappers.checkpoint)
    private readonly checkpointMapper: IMapper<Checkpoint, CheckpointDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortMaterialDetailsArgs,
  ): Promise<GetAffectedCohortMaterialDetailsResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCohortInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingCohortInstructor)
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t(
          "common.errors.instructor_not_in_cohort",
        ),
        status: HttpStatus.FORBIDDEN,
      })

    const existingUser = await this.userRepo.getById(args.instructorId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingMaterial = await this.materialRepo.get({
      cohortId: args.cohortId,
      materialId: args.materialId,
    })

    if (!existingMaterial)
      return Left.create({
        code: "material_not_found" as const,
        message: await this.translator.t("common.errors.material_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCheckpoint = await this.checkpointRepo.getById({
      checkpointId: existingMaterial.material,
      language: existingUser.preferredLanguage,
    })

    if (!existingCheckpoint)
      return Left.create({
        code: "checkpoint_not_found" as const,
        message: await this.translator.t("common.errors.checkpoint_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedCheckpoint = this.checkpointMapper.toDTO(existingCheckpoint)
    return Right.create(mappedCheckpoint)
  }
}
