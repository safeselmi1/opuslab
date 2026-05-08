import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Events, Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { isFileLink } from "../../../utils/is-file-link"
import { ICompletedCheckpointFeedbackRepo } from "../../checkpoint_feedback/config/i-completed-checkpoint-feedback.repo"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { ICohortMemberRepo } from "../../cohort_member/config/i-cohort-member.repo"
import { ICompletedCheckpointRepo } from "../../completed_checkpoint/config/i-completed-checkpoint.repo"
import { ICompletedNodeRepo } from "../../completed_node/config/i-completed-node.repo"
import { INodeCompletedEvent } from "../../completed_node/node_completed/node-completed.event"
import { IMaterialRepo } from "../../material/config/i-material.repo"
import { IMaterialSubmissionFeedbackRepo } from "../../material_feedback/i-material-submission-feedback.repo"
import { IMaterialSubmissionRepo } from "../../material_submission/i-material-submission.repo"
import {
  ISubmitMaterialFeedbackUseCase,
  SubmitMaterialFeedbackArgs,
  SubmitMaterialFeedbackResult,
} from "./i-submit-material-feedback-use-case"

@Injectable()
export class SubmitMaterialFeedbackUseCase
  implements ISubmitMaterialFeedbackUseCase
{
  constructor(
    @Inject(Repos.material) private readonly materialRepo: IMaterialRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.materialSubmission)
    private readonly materialSubmissionRepo: IMaterialSubmissionRepo,
    @Inject(Repos.materialSubmissionFeedback)
    private readonly materialSubmissionFeedbackRepo: IMaterialSubmissionFeedbackRepo,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.completedCheckpoint)
    private readonly completedCheckpointRepo: ICompletedCheckpointRepo,
    @Inject(Repos.completedCheckpointFeedback)
    private readonly completedCheckpointFeedbackRepo: ICompletedCheckpointFeedbackRepo,
    @Inject(Events.completedNode)
    private readonly completedNodeEvent: INodeCompletedEvent,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: SubmitMaterialFeedbackArgs,
  ): Promise<SubmitMaterialFeedbackResult> {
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

    const existingMaterialSubmission = await this.materialSubmissionRepo.get({
      cohortId: args.cohortId,
      materialId: args.materialId,
      studentId: args.studentId,
    })

    if (!existingMaterialSubmission)
      return Left.create({
        code: "submission_not_found" as const,
        message: await this.translator.t("common.errors.submission_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCompletedNode = await this.completedNodeRepo.get({
      entityId: args.materialId,
      pathId: existingCohort.path,
      studentId: args.studentId,
    })

    if (!existingCompletedNode)
      return Left.create({
        code: "submission_not_found" as const,
        message: await this.translator.t("common.errors.submission_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCompletedCheckpoint = await this.completedCheckpointRepo.get({
      checkpointId: args.materialId,
      pathId: existingCohort.path,
      studentId: args.studentId,
    })

    if (!existingCompletedCheckpoint)
      return Left.create({
        code: "submission_not_found" as const,
        message: await this.translator.t("common.errors.submission_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingMaterialSubmissionFeedback =
      await this.materialSubmissionFeedbackRepo.get({
        cohortId: args.cohortId,
        materialId: args.materialId,
        studentId: args.studentId,
      })

    if (existingMaterialSubmissionFeedback)
      return Left.create({
        code: "already_submitted_material_feedback" as const,
        message: await this.translator.t(
          "common.errors.already_submitted_material_feedback",
        ),
        status: HttpStatus.CONFLICT,
      })

    const existingCompletedCheckpointFeedback =
      await this.completedCheckpointFeedbackRepo.get({
        checkpointId: args.materialId,
        pathId: existingCohort.path,
        studentId: args.studentId,
      })

    if (existingCompletedCheckpointFeedback)
      return Left.create({
        code: "already_submitted_material_feedback" as const,
        message: await this.translator.t(
          "common.errors.already_submitted_material_feedback",
        ),
        status: HttpStatus.CONFLICT,
      })

    const evaluatedAt = new Date()
    const survey = Object.fromEntries(args.survey)
    const feedback = args.feedback.map((url) => ({
      type: isFileLink(url),
      url,
    }))

    await this.completedNodeRepo.save({
      ...existingCompletedNode,
      isCompleted: true,
      score: args.score,
    })

    await this.completedCheckpointRepo.save({
      ...existingCompletedCheckpoint,
      score: args.score,
    })

    await this.materialSubmissionFeedbackRepo.save({
      cohort: existingCohort.cohortId,
      evaluatedAt,
      feedback,
      material: args.materialId,
      score: args.score,
      student: args.studentId,
      survey,
    })

    await this.completedCheckpointFeedbackRepo.save({
      checkpoint: args.materialId,
      evaluatedAt,
      feedback,
      path: existingCohort.path,
      score: args.score,
      student: args.studentId,
      survey,
    })

    await this.eventHub.send({
      activity: "rate-checkpoint",
      createdAt: new Date(),
      payload: {
        checkpointId: existingMaterial.material,
        pathId: existingCohort.path,
        studentId: args.studentId,
      },
    })

    await this.completedNodeEvent.newCompletedNode({
      entityId: args.materialId,
      pathId: existingCohort.path,
      studentId: args.studentId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.material_feedback_submitted_successfully",
      ),
      payload: {
        cohortId: args.cohortId,
        materialId: args.materialId,
        studentId: args.studentId,
      },
    })
  }
}
