import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { IGraphRepo } from "../../graph/config/i-graph.repo"
import { IEdgeRepo } from "../config/i-edge.repo"
import {
  CreateEdgeArgs,
  CreateEdgeResult,
  ICreateEdgeUseCase,
} from "./i-create-edge-use-case"

@Injectable()
export class CreateEdgeUseCase implements ICreateEdgeUseCase {
  constructor(
    @Inject(Repos.edge) private readonly edgeRepo: IEdgeRepo,
    @Inject(Repos.graph) private readonly graphRepo: IGraphRepo,
    private readonly translator: Translator,
  ) {}

  async execute({ source, target }: CreateEdgeArgs): Promise<CreateEdgeResult> {
    const existingSource = await this.graphRepo.getById(source)
    if (!existingSource)
      return Left.create({
        code: "graph_not_found" as const,
        message: await this.translator.t(
          "common.errors.source_graph_item_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingTarget = await this.graphRepo.getById(target)
    if (!existingTarget)
      return Left.create({
        code: "graph_not_found" as const,
        message: await this.translator.t(
          "common.errors.target_graph_item_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    await this.edgeRepo.save({
      edgeId: generateId(),
      source,
      target,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.edge_created"),
      payload: { source, target },
    })
  }
}
