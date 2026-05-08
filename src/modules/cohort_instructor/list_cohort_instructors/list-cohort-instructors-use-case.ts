import { Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Right } from "../../../utils/either"
import { CohortInstructor } from "../config/cohort-instructor.domain"
import { CohortInstructorDTO } from "../config/cohort-instructor.dto"
import { ICohortInstructorRepo } from "../config/i-cohort-instructor.repo"
import {
  IListCohortInstructorsUseCase,
  ListCohortInstructorsResult,
} from "./i-list-cohort-instructors-use-case"

@Injectable()
export class ListCohortInstructorsUseCase
  implements IListCohortInstructorsUseCase
{
  constructor(
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Mappers.cohortInstructor)
    private readonly cohortInstructorMapper: IMapper<
      CohortInstructor,
      CohortInstructorDTO
    >,
  ) {}

  async execute(cohortId: string): Promise<ListCohortInstructorsResult> {
    const cohortInstructors =
      await this.cohortInstructorRepo.listByCohortId(cohortId)

    const mappedCohortInstructors = cohortInstructors.map(
      this.cohortInstructorMapper.toDTO,
    )

    return Right.create(mappedCohortInstructors)
  }
}
