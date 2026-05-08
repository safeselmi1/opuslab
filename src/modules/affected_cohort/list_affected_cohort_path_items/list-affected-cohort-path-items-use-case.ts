import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import { IMapper } from "src/common/mapper"
import { Translator } from "src/modules/translator/translator.service"
import { Mappers, Repos } from "src/utils/constants"
import { Left, Right } from "src/utils/either"

import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../../cohort_instructor/config/i-cohort-instructor.repo"
import { TEntity } from "../../graph/config/graph.domain"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IPathItemRepo } from "../../path_item/config/i-path-item.repo"
import { PathItem } from "../../path_item/config/path-item.domain"
import { PathItemDTO } from "../../path_item/config/path-item.dto"
import { IUserRepo } from "../../user/config/i-user.repo"
import {
  IListAffectedCohortPathItemsUseCase,
  ListAffectedCohortPathItemsArgs,
  ListAffectedCohortPathItemsResult,
} from "./i-list-affected-cohort-path-items-use-case"

@Injectable()
export class ListAffectedCohortPathItemsUseCase
  implements IListAffectedCohortPathItemsUseCase
{
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Mappers.pathItem)
    private readonly pathItemMapper: IMapper<PathItem, PathItemDTO>,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.pathItem) private readonly pathItemRepo: IPathItemRepo,
    private readonly translator: Translator,
  ) {}

  async execute(
    args: ListAffectedCohortPathItemsArgs,
  ): Promise<ListAffectedCohortPathItemsResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort)
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingCohortInstructor = await this.cohortInstructorRepo.get({
      cohortId: args.cohortId,
      instructorId: args.instructorId,
    })

    if (!existingCohortInstructor)
      return Left.create({
        code: "not_cohort_instructor" as const,
        message: await this.translator.t(
          "common.errors.not_assigned_to_cohort",
        ),
        status: HttpStatus.FORBIDDEN,
      })

    const existingUser = await this.userRepo.getById(args.instructorId)
    if (!existingUser)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.instructor_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const existingPath = await this.pathRepo.getById({
      language: existingUser.preferredLanguage,
      pathId: existingCohort.path,
    })

    if (!existingPath)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("common.errors.path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const pathItems = await this.pathItemRepo.list({
      entityType: args.entityType as TEntity,
      pathId: existingCohort.path,
    })

    const mappedPathItems = pathItems.map((item) =>
      this.pathItemMapper.toDTO(item),
    )

    return Right.create(mappedPathItems)
  }
}
