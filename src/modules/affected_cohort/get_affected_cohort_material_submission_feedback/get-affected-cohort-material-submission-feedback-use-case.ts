import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { ICohortMemberRepo } from "../../cohort_member/config/i-cohort-member.repo"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IMaterialSubmissionFeedbackRepo } from "../../material_feedback/i-material-submission-feedback.repo"
import { MaterialSubmissionFeedback } from "../../material_feedback/material-submission-feedback.domain"
import { MaterialSubmissionFeedbackDTO } from "../../material_feedback/material-submission-feedback.dto"
import { IMaterialSubmissionRepo } from "../../material_submission/i-material-submission.repo"
import {
  GetAffectedCohortMaterialSubmissionFeedbackArgs,
  GetAffectedCohortMaterialSubmissionFeedbackResult,
  IGetAffectedCohortMaterialSubmissionFeedbackUseCase,
} from "./i-get-affected-cohort-material-submission-feedback-use-case"

@Injectable()
export class GetAffectedCohortMaterialSubmissionFeedbackUseCase
  implements IGetAffectedCohortMaterialSubmissionFeedbackUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.materialSubmission)
    private readonly materialSubmissionRepo: IMaterialSubmissionRepo,
    @Inject(Repos.materialSubmissionFeedback)
    private readonly materialSubmissionFeedbackRepo: IMaterialSubmissionFeedbackRepo,
    @Inject(Mappers.materialSubmissionFeedback)
    private readonly materialSubmissionFeedbackMapper: IMapper<
      MaterialSubmissionFeedback,
      MaterialSubmissionFeedbackDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetAffectedCohortMaterialSubmissionFeedbackArgs,
  ): Promise<GetAffectedCohortMaterialSubmissionFeedbackResult> {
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
        message: await this.translator.t("common.errors.submission_not_found"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const existingMaterialSubmissionFeedback =
      await this.materialSubmissionFeedbackRepo.get({
        cohortId: args.cohortId,
        materialId: args.materialId,
        studentId: args.studentId,
      })

    if (!existingMaterialSubmissionFeedback)
      return Left.create({
        code: "material_submission_feedback_not_found" as const,
        message: await this.translator.t(
          "common.errors.material_submission_feedback_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedExistingMaterialSubmissionFeedback =
      this.materialSubmissionFeedbackMapper.toDTO(
        existingMaterialSubmissionFeedback,
      )

    return Right.create(mappedExistingMaterialSubmissionFeedback)
  }
}
