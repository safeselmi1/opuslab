import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { Cohort } from "../config/cohort.domain"
import { CohortDTO } from "../config/cohort.dto"
import { ICohortRepo } from "../config/i-cohort.repo"
import {
  IListCohortsUseCase,
  ListCohortsArgs,
  ListCohortsResult,
} from "./i-list-cohorts-use-case"

@Injectable()
export class ListCohortsUseCase implements IListCohortsUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Mappers.cohort)
    private readonly cohortMapper: IMapper<Cohort, CohortDTO>,
  ) {}

  async execute(args: ListCohortsArgs): Promise<ListCohortsResult> {
    const cohorts = await this.cohortRepo.list(args)
    const result = cohorts.map(this.cohortMapper.toDTO)
    return Right.create(result)
  }
}
