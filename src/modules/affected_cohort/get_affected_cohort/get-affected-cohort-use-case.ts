import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { CohortInstructor } from "../../cohort_instructor/config/cohort-instructor.domain"
import { CohortInstructorDTO } from "../../cohort_instructor/config/cohort-instructor.dto"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import {
  GetAffectedCohortArgs,
  GetAffectedCohortResult,
  IGetAffectedCohortUseCase,
} from "./i-get-affected-cohort-use-case"

@Injectable()
export class GetAffectedCohortUseCase implements IGetAffectedCohortUseCase {
  constructor(
    @Inject(Repos.cohort)
    private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Mappers.cohortInstructor)
    private readonly cohortInstructorMapper: IMapper<
      CohortInstructor,
      CohortInstructorDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetAffectedCohortArgs): Promise<GetAffectedCohortResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingCohortInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingCohortInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t("common.errors.not_cohort_instructor"),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const mappedAffectedCohort = this.cohortInstructorMapper.toDTO(
      existingCohortInstructor,
    )

    return Right.create(mappedAffectedCohort)
  }
}
