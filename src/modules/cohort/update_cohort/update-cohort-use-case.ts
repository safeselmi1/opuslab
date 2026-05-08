import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IPathRepo } from "../../path/config/i-path.repo"
import { ICohortRepo } from "../config/i-cohort.repo"
import {
  IUpdateCohortUseCase,
  UpdateCohortArgs,
  UpdateCohortResult,
} from "./i-update-cohort-use-case"

@Injectable()
export class UpdateCohortUseCase implements IUpdateCohortUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: UpdateCohortArgs): Promise<UpdateCohortResult> {
    const existingCohort = await this.cohortRepo.getById(args.cohortId)
    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_does_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    if (args.pathId) {
      const existingPath = await this.pathRepo.getById({ pathId: args.pathId })
      if (!existingPath)
        return Left.create({
          code: "path_not_found" as const,
          message: await this.translator.t("common.errors.path_not_found"),
          status: HttpStatus.NOT_FOUND,
        })

      if (existingCohort.status === "finished")
        return Left.create({
          code: "cohort_finished" as const,
          message: await this.translator.t(
            "common.errors.cannot_update_path_cohort_finished",
          ),
          status: HttpStatus.BAD_REQUEST,
        })
    }

    let status = existingCohort.status
    if (args.startDate) {
      if (existingCohort.status === "finished")
        return Left.create({
          code: "cohort_finished" as const,
          message: await this.translator.t(
            "common.errors.cannot_update_start_date_cohort_finished",
          ),
          status: HttpStatus.BAD_REQUEST,
        })

      const now = moment()
      const start = moment(args.startDate)
      status = start.isAfter(now) ? "incoming" : "ongoing"
    }

    await this.cohortRepo.save({
      ...existingCohort,
      name: args.name || existingCohort.name,
      path: args.pathId || existingCohort.path,
      startDate: args.startDate || existingCohort.startDate,
      status,
      updatedAt: new Date(),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.cohort_updated_successfully",
      ),
      payload: { cohortId: args.cohortId },
    })
  }
}
