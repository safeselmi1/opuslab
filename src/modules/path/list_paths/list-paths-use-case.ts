import { HttpStatus, Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathRepo } from "../config/i-path.repo"
import { Path } from "../config/path.domain"
import { PathDTO } from "../config/path.dto"
import {
  IListPathsUseCase,
  ListPathsArgs,
  ListPathsResult,
} from "./i-list-paths-use-case"

@Injectable()
export class ListPathsUseCase implements IListPathsUseCase {
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Mappers.path) private readonly pathMapper: IMapper<Path, PathDTO>,
  ) {}

  async execute(args: ListPathsArgs): Promise<ListPathsResult> {
    const paths = await this.pathRepo.list({ category: args.category })
    const mappedPaths = paths.map(this.pathMapper.toDTO)
    return Right.create(mappedPaths)
  }
}
