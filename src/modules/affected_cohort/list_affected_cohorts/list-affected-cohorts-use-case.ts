import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { CohortInstructor } from "../../cohort_instructor/config/cohort-instructor.domain"
import { CohortInstructorDTO } from "../../cohort_instructor/config/cohort-instructor.dto"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import {
  IListAffectedCohortsUseCase,
  ListAffectedCohortsResult,
} from "./i-list-affected-cohorts-use-case"

@Injectable()
export class ListAffectedCohortsUseCase implements IListAffectedCohortsUseCase {
  constructor(
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Mappers.cohortInstructor)
    private readonly cohortInstructorMapper: IMapper<
      CohortInstructor,
      CohortInstructorDTO
    >,
  ) {}

  async execute(instructorId: string): Promise<ListAffectedCohortsResult> {
    const cohortInstructors =
      await this.cohortInstructorRepo.listByInstructorId(instructorId)

    const mapped = cohortInstructors.map(this.cohortInstructorMapper.toDTO)
    return Right.create(mapped)
  }
}
