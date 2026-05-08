import { HttpStatus, Inject, Injectable } from "@nestjs/common"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathRepo } from "../../path/config/i-path.repo"
import { Path } from "../../path/config/path.domain"
import { PathDTO } from "../../path/config/path.dto"
import {
  IListExplorePathsUseCase,
  ListExplorePathsArgs,
  ListExplorePathsResult,
} from "./i-list-explore-paths-use-case"

@Injectable()
export class ListExplorePathsUseCase implements IListExplorePathsUseCase {
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Mappers.path) private readonly pathMapper: IMapper<Path, PathDTO>,
  ) {}

  async execute(args: ListExplorePathsArgs): Promise<ListExplorePathsResult> {
    const paths = await this.pathRepo.list(args)
    const mappedPaths = paths.map(this.pathMapper.toDTO)
    return Right.create(mappedPaths)
  }
}
