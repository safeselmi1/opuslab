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
  IListAffectedCohortMaterialsUseCase,
  ListAffectedCohortMaterialsArgs,
  ListAffectedCohortMaterialsResult,
} from "./i-list-affected-cohort-materials-use-case"

@Injectable()
export class ListAffectedCohortMaterialsUseCase
  implements IListAffectedCohortMaterialsUseCase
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
    args: ListAffectedCohortMaterialsArgs,
  ): Promise<ListAffectedCohortMaterialsResult> {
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

    const materials = await this.materialRepo.listByCohortId(args.cohortId)
    const mappedMaterials = materials.map(this.materialMapper.toDTO)
    return Right.create(mappedMaterials)
  }
}
