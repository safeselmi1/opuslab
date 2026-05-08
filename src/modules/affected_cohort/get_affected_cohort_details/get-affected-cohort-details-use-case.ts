import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Cohort } from "../../cohort/config/cohort.domain"
import { CohortDTO } from "../../cohort/config/cohort.dto"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import {
  GetAffectedCohortDetailsArgs,
  GetAffectedCohortDetailsResult,
  IGetAffectedCohortDetailsUseCase,
} from "./i-get-affected-cohort-details-use-case"

@Injectable()
export class GetAffectedCohortDetailsUseCase
  implements IGetAffectedCohortDetailsUseCase
{
  constructor(
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Mappers.cohort)
    private readonly cohortMapper: IMapper<Cohort, CohortDTO>,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortDetailsArgs,
  ): Promise<GetAffectedCohortDetailsResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t(
          "common.errors.not_assigned_to_cohort",
        ),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const mappedCohort = this.cohortMapper.toDTO(existingCohort)
    return Right.create(mappedCohort)
  }
}
