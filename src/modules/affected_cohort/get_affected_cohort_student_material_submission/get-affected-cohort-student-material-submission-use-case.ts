import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { ICohortMemberRepo } from "../../cohort_member/config/i-cohort-member.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IMaterialSubmissionRepo } from "../../material_submission/i-material-submission.repo"
import { MaterialSubmission } from "../../material_submission/material-submission.domain"
import { MaterialSubmissionDTO } from "../../material_submission/material-submission.dto"
import {
  GetAffectedCohortStudentMaterialSubmissionArgs,
  GetAffectedCohortStudentMaterialSubmissionResult,
  IGetAffectedCohortStudentMaterialSubmissionUseCase,
} from "./i-get-affected-cohort-student-material-submission-use-case"

@Injectable()
export class GetAffectedCohortStudentMaterialSubmissionUseCase
  implements IGetAffectedCohortStudentMaterialSubmissionUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.materialSubmission)
    private readonly materialSubmissionRepo: IMaterialSubmissionRepo,
    @Inject(Repos.material)
    private readonly materialRepo: IMaterialRepo,
    @Inject(Mappers.materialSubmission)
    private readonly materialSubmissionMapper: IMapper<
      MaterialSubmission,
      MaterialSubmissionDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortStudentMaterialSubmissionArgs,
  ): Promise<GetAffectedCohortStudentMaterialSubmissionResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingMaterial = await this.materialRepo.get({
      cohortId: args.cohortId,
      materialId: args.materialId,
    })

    if (!existingMaterial)
      return Left.create({
        code: "material_not_found" as const,
        message: await this.translator.t("common.errors.material_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingInstructor) {
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t("common.errors.unauthorized_access"),
        status: HttpStatus.FORBIDDEN,
      })
    }

    const existingStudent = await this.cohortMemberRepo.get({
      cohortId: args.cohortId,
      studentId: args.studentId,
    })

    if (!existingStudent) {
      return Left.create({
        code: "cohort_member_not_found" as const,
        message: await this.translator.t(
          "common.errors.cohort_member_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingSubmission = await this.materialSubmissionRepo.get({
      cohortId: args.cohortId,
      materialId: args.materialId,
      studentId: args.studentId,
    })

    if (!existingSubmission) {
      return Left.create({
        code: "submission_not_found" as const,
        message: await this.translator.t(
          "common.errors.submission_not_belong_to_student",
        ),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const mappedMaterialSubmission =
      this.materialSubmissionMapper.toDTO(existingSubmission)

    return Right.create(mappedMaterialSubmission)
  }
}
