import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICheckpointRepo } from "../../checkpoint/config/i-checkpoint.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  GetCheckpointMetadataArgs,
  GetCheckpointMetadataResult,
  IGetCheckpointMetadataUseCase,
} from "./i-get-checkpoint-metadata-use-case"

@Injectable()
export class GetCheckpointMetadataUseCase
  implements IGetCheckpointMetadataUseCase
{
  constructor(
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: GetCheckpointMetadataArgs,
  ): Promise<GetCheckpointMetadataResult> {
    const existingUser = await this.userRepo.getById(args.studentId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.user_not_found"),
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

    return Right.create({
      ...existingCheckpoint,
      contentFileURL: undefined,
    })
  }
}
