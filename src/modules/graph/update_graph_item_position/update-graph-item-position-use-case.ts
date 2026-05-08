import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IGraphRepo } from "../config/i-graph.repo"
import {
  IUpdateGraphItemPositionUseCase,
  UpdateGraphItemPositionArgs,
  UpdateGraphItemPositionResult,
} from "./i-update-graph-item-position-use-case"

@Injectable()
export class UpdateGraphItemPositionUseCase
  implements IUpdateGraphItemPositionUseCase
{
  constructor(
    @Inject(Repos.graph) private readonly graphRepo: IGraphRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: UpdateGraphItemPositionArgs,
  ): Promise<UpdateGraphItemPositionResult> {
    const existingGraphItem = await this.graphRepo.getById(args.graphId)
    if (!existingGraphItem)
      return Left.create({
        code: "graph_not_found" as const,
        message: await this.translator.t(
          "common.errors.graph_item_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    await this.graphRepo.save({
      ...existingGraphItem,
      position: { x: args.x, y: args.y },
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.graph_item_position_updated",
      ),
      payload: { graphId: args.graphId },
    })
  }
}
