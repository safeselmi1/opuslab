import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Cohort } from "../config/cohort.domain"
import { CohortDTO } from "../config/cohort.dto"
import { ICohortRepo } from "../config/i-cohort.repo"
import {
  GetCohortDetailsResult,
  IGetCohortUseCase,
} from "./i-get-cohort-use-case"

@Injectable()
export class GetCohortUseCase implements IGetCohortUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Mappers.cohort)
    private readonly cohortMapper: IMapper<Cohort, CohortDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(cohortId: string): Promise<GetCohortDetailsResult> {
    const existingCohort = await this.cohortRepo.getById(cohortId)

    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedCohort = this.cohortMapper.toDTO(existingCohort)
    return Right.create(mappedCohort)
  }
}
