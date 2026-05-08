import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEdgeRepo } from "../config/i-edge.repo"
import {
  DeleteEdgeArgs,
  DeleteEdgeResult,
  IDeleteEdgeUseCase,
} from "./i-delete-edge-use-case"

@Injectable()
export class DeleteEdgeUseCase implements IDeleteEdgeUseCase {
  constructor(
    @Inject(Repos.edge) private readonly edgeRepo: IEdgeRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: DeleteEdgeArgs): Promise<DeleteEdgeResult> {
    // TODO: don't delete edge if nodes are part of a path
    const isEdgeExist = await this.edgeRepo.get({
      source: args.source,
      target: args.target,
    })

    if (!isEdgeExist)
      return Left.create({
        code: "edge_not_found" as const,
        message: await this.translator.t("common.errors.edge_does_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })

    await this.edgeRepo.delete({ source: args.source, target: args.target })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("common.success.edge_deleted"),
      payload: { source: args.source, target: args.target },
    })
  }
}
