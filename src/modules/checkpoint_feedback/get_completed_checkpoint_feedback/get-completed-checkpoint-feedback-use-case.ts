import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICheckpointRepo } from "../../checkpoint/config/i-checkpoint.repo"
import { ICompletedCheckpointRepo } from "../../completed_checkpoint/config/i-completed-checkpoint.repo"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { CompletedCheckpointFeedback } from "../config/completed-checkpoint-feedback.domain"
import { CompletedCheckpointFeedbackDTO } from "../config/completed-checkpoint-feedback.dto"
import { ICompletedCheckpointFeedbackRepo } from "../config/i-completed-checkpoint-feedback.repo"
import {
  GetCompletedCheckpointFeedbackArgs,
  GetCompletedCheckpointFeedbackResult,
  IGetCompletedCheckpointFeedbackUseCase,
} from "./i-get-completed-checkpoint-feedback-use-case"

@Injectable()
export class GetCompletedCheckpointFeedbackUseCase
  implements IGetCompletedCheckpointFeedbackUseCase
{
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedCheckpoint)
    private readonly completedCheckpointRepo: ICompletedCheckpointRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    @Inject(Repos.completedCheckpointFeedback)
    private readonly completedCheckpointFeedbackRepo: ICompletedCheckpointFeedbackRepo,
    @Inject(Mappers.completedCheckpointFeedback)
    private readonly completedCheckpointFeedbackMapper: IMapper<
      CompletedCheckpointFeedback,
      CompletedCheckpointFeedbackDTO
    >,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetCompletedCheckpointFeedbackArgs,
  ): Promise<GetCompletedCheckpointFeedbackResult> {
    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCheckpoint = await this.checkpointRepo.getById({
      checkpointId: args.checkpointId,
    })

    if (!existingCheckpoint)
      return Left.create({
        code: "checkpoint_not_found" as const,
        message: await this.translator.t("common.errors.checkpoint_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPathItem = await this.pathItemRepo.get({
      entityId: args.checkpointId,
      pathId: args.pathId,
    })

    if (!existingPathItem)
      return Left.create({
        code: "entity_not_in_path" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_not_in_path",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t(
          "common.errors.student_not_enrolled_in_path",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedCheckpoint = await this.completedCheckpointRepo.get({
      checkpointId: args.checkpointId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingCompletedCheckpoint)
      return Left.create({
        code: "checkpoint_not_started" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_not_started",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const existingCompletedCheckpointFeedback =
      await this.completedCheckpointFeedbackRepo.get({
        checkpointId: args.checkpointId,
        pathId: args.pathId,
        studentId: args.studentId,
      })

    if (!existingCompletedCheckpointFeedback)
      return Left.create({
        code: "checkpoint_evaluation_not_available" as const,
        message: await this.translator.t(
          "common.errors.checkpoint_evaluation_not_available",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedCompletedCheckpointFeedback =
      this.completedCheckpointFeedbackMapper.toDTO(
        existingCompletedCheckpointFeedback,
      )

    return Right.create(mappedCompletedCheckpointFeedback)
  }
}
