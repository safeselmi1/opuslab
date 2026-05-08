import { HttpStatus, Injectable } from "@nestjs/common"
import { Inject } from "@nestjs/common/decorators/core"
import * as moment from "moment"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateId } from "../../../utils/generate-id"
import { IPathRepo } from "../../path/config/i-path.repo"
import { ICohortRepo } from "../config/i-cohort.repo"
import {
  CreateCohortArgs,
  CreateCohortResult,
  ICreateCohortUseCase,
} from "./i-create-cohort-use-case"

@Injectable()
export class CreateCohortUseCase implements ICreateCohortUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: CreateCohortArgs): Promise<CreateCohortResult> {
    const path = await this.pathRepo.getById({ pathId: args.pathId })
    if (!path)
      return Left.create({
        code: "path_not_found" as const,
        message: await this.translator.t("path_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    const cohortId = generateId()
    const creationDate = new Date()

    const now = moment()
    const start = moment(args.startDate)
    const status = start.isAfter(now) ? "incoming" : "ongoing"

    await this.cohortRepo.save({
      cohortId,
      createdAt: creationDate,
      deletedAt: undefined,
      instructorsCount: 0,
      name: args.name,
      path: args.pathId,
      startDate: args.startDate,
      status,
      studentsCount: 0,
      updatedAt: creationDate,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t("cohort_created"),
      payload: { cohortId },
    })
  }
}
