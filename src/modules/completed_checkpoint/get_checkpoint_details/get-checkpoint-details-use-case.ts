import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Checkpoint } from "../../checkpoint/config/checkpoint.domain"
import { CheckpointDTO } from "../../checkpoint/config/checkpoint.dto"
import { ICheckpointRepo } from "../../checkpoint/config/i-checkpoint.repo"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { ICompletedCheckpointRepo } from "../config/i-completed-checkpoint.repo"
import {
  GetCheckpointArgs,
  GetCheckpointResult,
  IGetCheckpointDetailsUseCase,
} from "./i-get-checkpoint-details-use-case"

@Injectable()
export class GetCheckpointDetailsUseCase
  implements IGetCheckpointDetailsUseCase
{
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.completedCheckpoint)
    private readonly completedCheckpointRepo: ICompletedCheckpointRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    @Inject(Mappers.checkpoint)
    private readonly checkpointMapper: IMapper<Checkpoint, CheckpointDTO>,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GetCheckpointArgs): Promise<GetCheckpointResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCheckpoint = await this.checkpointRepo.getById({
      checkpointId: args.checkpointId,
      language: existingUser.preferredLanguage,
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
        message: await this.translator.t("common.errors.path_not_enrolled"),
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

    const mappedCheckpoint = this.checkpointMapper.toDTO(existingCheckpoint)
    return Right.create(mappedCheckpoint)
  }
}
