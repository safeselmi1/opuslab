import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { Checkpoint } from "../config/checkpoint.domain"
import { CheckpointDTO } from "../config/checkpoint.dto"
import { ICheckpointRepo } from "../config/i-checkpoint.repo"
import {
  GetCheckpointResult,
  IGetCheckpointUseCase,
} from "./i-get-checkpoint-use-case"

@Injectable()
export class GetCheckpointUseCase implements IGetCheckpointUseCase {
  constructor(
    @Inject(Mappers.checkpoint)
    private readonly checkpointMapper: IMapper<Checkpoint, CheckpointDTO>,
    @Inject(Repos.checkpoint) private readonly checkpointRepo: ICheckpointRepo,
    private readonly translator: Translator,
  ) {}

  async execute(checkpointId: string): Promise<GetCheckpointResult> {
    const checkpoint = await this.checkpointRepo.getById({ checkpointId })
    if (!checkpoint)
      return Left.create({
        code: "checkpoint_not_found",
        message: await this.translator.t("common.errors.checkpoint_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedCheckpoint = this.checkpointMapper.toDTO(checkpoint)
    return Right.create(mappedCheckpoint)
  }
}
