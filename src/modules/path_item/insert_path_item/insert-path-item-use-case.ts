import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEdgeRepo } from "../../edge/config/i-edge.repo"
import { IGraphRepo } from "../../graph/config/i-graph.repo"
import { IPathItemRepo } from "../config/i-path-item.repo"
import {
  IInsertPathItemUseCase,
  InsertPathItemArgs,
  InsertPathItemResult,
} from "./i-insert-path-item-use-case"

@Injectable()
export class InsertPathItemUseCase implements IInsertPathItemUseCase {
  constructor(
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    @Inject(Repos.graph) private readonly graphRepo: IGraphRepo,
    @Inject(Repos.edge) private readonly edgeRepo: IEdgeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: InsertPathItemArgs): Promise<InsertPathItemResult> {
    const existingPathItem = await this.pathItemRepo.getById(args.pathItemId)
    if (!existingPathItem)
      return Left.create({
        code: "path_item_not_found" as const,
        message: await this.translator.t(
          "common.errors.path_item_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingGraphItem = await this.graphRepo.getByEntity(
      existingPathItem.entity,
    )

    if (!existingGraphItem)
      return Left.create({
        code: "graph_not_found" as const,
        message: await this.translator.t(
          "common.errors.source_graph_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingNextItem = await this.pathItemRepo.getById(args.nextItemId)
    if (!existingNextItem)
      return Left.create({
        code: "path_item_not_found" as const,
        message: await this.translator.t(
          "common.errors.path_item_does_not_exist",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingTargetGraphItem = await this.graphRepo.getByEntity(
      existingNextItem.entity,
    )

    if (!existingTargetGraphItem)
      return Left.create({
        code: "graph_not_found" as const,
        message: await this.translator.t(
          "common.errors.target_graph_not_found",
        ),
        status: HttpStatus.NOT_FOUND,
      })

    const existingEdge = await this.edgeRepo.get({
      source: existingGraphItem.graphId,
      target: existingTargetGraphItem.graphId,
    })

    if (!existingEdge)
      return Left.create({
        code: "edge_not_found" as const,
        message: await this.translator.t("common.errors.edge_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    if (existingPathItem.nextItem)
      return Left.create({
        code: "path_item_linked" as const,
        message: await this.translator.t("common.errors.path_item_next_linked"),
        status: HttpStatus.BAD_REQUEST,
      })

    if (existingNextItem.prevItem)
      return Left.create({
        code: "path_item_linked" as const,
        message: await this.translator.t(
          "common.errors.path_item_previous_linked",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const updatedAt = new Date()

    await this.pathItemRepo.save({
      ...existingPathItem,
      nextItem: args.nextItemId,
      updatedAt,
    })

    await this.pathItemRepo.save({
      ...existingNextItem,
      prevItem: existingPathItem.pathItemId,
      updatedAt,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.path_item_inserted"),
      payload: {
        nextItemId: args.nextItemId,
        pathItemId: args.pathItemId,
      },
    })
  }
}
