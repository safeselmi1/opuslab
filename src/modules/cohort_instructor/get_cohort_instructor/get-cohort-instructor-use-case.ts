import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { CohortInstructor } from "../config/cohort-instructor.domain"
import { CohortInstructorDTO } from "../config/cohort-instructor.dto"
import { ICohortInstructorRepo } from "../config/i-cohort-instructor.repo"
import {
  GetCohortInstructorArgs,
  GetCohortInstructorResult,
  IGetCohortInstructorUseCase,
} from "./i-get-cohort-instructor-use-case"

@Injectable()
export class GetCohortInstructorUseCase implements IGetCohortInstructorUseCase {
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

  async execute(
    args: GetCohortInstructorArgs,
  ): Promise<GetCohortInstructorResult> {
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
        code: "cohort_instructor_not_found" as const,
        message: await this.translator.t(
          "common.errors.cohort_instructor_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const mappedCohortInstructor =
      this.cohortInstructorMapper.toDTO(existingInstructor)
    return Right.create(mappedCohortInstructor)
  }
}
