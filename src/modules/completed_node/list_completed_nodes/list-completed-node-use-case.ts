import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { CompletedNode } from "../config/completed-node.domain"
import { CompletedNodeDTO } from "../config/completed-node.dto"
import { ICompletedNodeRepo } from "../config/i-completed-node.repo"
import {
  IListCompletedNodesUseCase,
  ListCompletedNodesArgs,
  ListCompletedNodesResult,
} from "./i-list-completed-nodes-use-case"

@Injectable()
export class ListCompletedNodeUseCase implements IListCompletedNodesUseCase {
  constructor(
    @Inject(Mappers.completedNode)
    private readonly completedNodeMapper: IMapper<
      CompletedNode,
      CompletedNodeDTO
    >,
    @Inject(Repos.completedNode)
    private readonly completedNodeRepo: ICompletedNodeRepo,
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListCompletedNodesArgs,
  ): Promise<ListCompletedNodesResult> {
    const existingEnrolledPath = await this.enrolledPathRepo.get({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingEnrolledPath)
      return Left.create({
        code: "path_not_enrolled" as const,
        message: await this.translator.t(
          "common.errors.path_not_enrolled_generic",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    const nodes = await this.completedNodeRepo.list({
      pathId: args.pathId,
      studentId: args.studentId,
    })

    const mappedNodes = nodes.map(this.completedNodeMapper.toDTO)
    return Right.create(mappedNodes)
  }
}
