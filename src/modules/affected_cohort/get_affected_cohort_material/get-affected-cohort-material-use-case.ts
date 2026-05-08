import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { Material } from "../../material/config/material.domain"
import { MaterialDTO } from "../../material/config/material.dto"
import {
  GetAffectedCohortMaterialArgs,
  GetAffectedCohortMaterialResult,
  IGetAffectedCohortMaterialUseCase,
} from "./i-get-affected-cohort-material-use-case"

@Injectable()
export class GetAffectedCohortMaterialUseCase
  implements IGetAffectedCohortMaterialUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Mappers.material)
    private readonly materialMapper: IMapper<Material, MaterialDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortMaterialArgs,
  ): Promise<GetAffectedCohortMaterialResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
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

    const mappedMaterial = this.materialMapper.toDTO(existingMaterial)
    return Right.create(mappedMaterial)
  }
}
