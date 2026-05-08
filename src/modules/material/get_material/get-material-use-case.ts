import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { IMaterialRepo } from "../config/i-material.repo"
import { Material } from "../config/material.domain"
import { MaterialDTO } from "../config/material.dto"
import {
  GetMaterialArgs,
  GetMaterialResult,
  IGetMaterialUseCase,
} from "./i-get-material-use-case"

@Injectable()
export class GetMaterialUseCase implements IGetMaterialUseCase {
  constructor(
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Mappers.material)
    private readonly materialMapper: IMapper<Material, MaterialDTO>,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetMaterialArgs): Promise<GetMaterialResult> {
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

    if (!existingMaterial) {
      return Left.create({
        code: "material_not_found" as const,
        message: await this.translator.t("common.errors.material_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const mappedMaterial = this.materialMapper.toDTO(existingMaterial)
    return Right.create(mappedMaterial)
  }
}
