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
  GetCompletedNodeArgs,
  GetCompletedNodeResult,
  IGetCompletedNodeUseCase,
} from "./i-get-completed-node-use-case"

@Injectable()
export class GetCompletedNodeUseCase implements IGetCompletedNodeUseCase {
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

  async execute(args: GetCompletedNodeArgs): Promise<GetCompletedNodeResult> {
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

    const existingCompletedNode = await this.completedNodeRepo.get({
      entityId: args.entityId,
      pathId: args.pathId,
      studentId: args.studentId,
    })

    if (!existingCompletedNode)
      return Left.create({
        code: "node_not_completed" as const,
        message: await this.translator.t("common.errors.node_not_completed"),
        status: HttpStatus.BAD_REQUEST,
      })

    const mappedCompletedNode = this.completedNodeMapper.toDTO(
      existingCompletedNode,
    )
    return Right.create(mappedCompletedNode)
  }
}
