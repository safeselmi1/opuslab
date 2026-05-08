import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { Translator } from "src/modules/translator/translator.service"

import { IMapper } from "../../../common/mapper"
import { Mappers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathRepo } from "../../path/config/i-path.repo"
import { Path } from "../../path/config/path.domain"
import { PathDTO } from "../../path/config/path.dto"
import {
  GetExplorePathResult,
  IGetExplorePathUseCase,
} from "./i-get-explore-path-use-case"

@Injectable()
export class GetExplorePathUseCase implements IGetExplorePathUseCase {
  constructor(
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Mappers.path) private readonly pathMapper: IMapper<Path, PathDTO>,
    private readonly translator: Translator,
  ) {}

  async execute(pathId: string): Promise<GetExplorePathResult> {
    const existingPath = await this.pathRepo.getById({ pathId })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const mappedPath = this.pathMapper.toDTO(existingPath)
    return Right.create(mappedPath)
  }
}
