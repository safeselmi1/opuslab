import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { IMaterialSubmissionRepo } from "../../material_submission/i-material-submission.repo"
import { MaterialSubmission } from "../../material_submission/material-submission.domain"
import { MaterialSubmissionDTO } from "../../material_submission/material-submission.dto"
import {
  IListAffectedCohortMaterialsSubmissionsUseCase,
  ListAffectedCohortMaterialSubmissionsArgs,
  ListAffectedCohortMaterialSubmissionsResult,
} from "./i-list-affected-cohort-materials-submissions-use-case"

@Injectable()
export class ListAffectedCohortMaterialsSubmissionsUseCase
  implements IListAffectedCohortMaterialsSubmissionsUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.materialSubmission)
    private readonly materialSubmissionRepo: IMaterialSubmissionRepo,
    @Inject(Mappers.materialSubmission)
    private readonly materialSubmissionMapper: IMapper<
      MaterialSubmission,
      MaterialSubmissionDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListAffectedCohortMaterialSubmissionsArgs,
  ): Promise<ListAffectedCohortMaterialSubmissionsResult> {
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
          "common.errors.instructor_no_access_to_cohort",
        ),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const submissions = await this.materialSubmissionRepo.list({
      cohortId: args.cohortId,
      materialId: args.materialId,
      status: args.status,
      studentId: args.studentId,
    })

    const mapped = submissions.map(this.materialSubmissionMapper.toDTO)
    return Right.create(mapped)
  }
}
