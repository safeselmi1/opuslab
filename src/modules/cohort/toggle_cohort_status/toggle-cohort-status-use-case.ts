import { HttpStatus, Inject, Injectable } from "@nestjs/common"
import * as moment from "moment/moment"
import { Translator } from "src/modules/translator/translator.service"

import { Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { ICohortRepo } from "../config/i-cohort.repo"
import {
  IToggleCohortStatusUseCase,
  ToggleCohortStatusResult,
} from "./i-toggle-cohort-status-use-case"

@Injectable()
export class ToggleCohortStatusUseCase implements IToggleCohortStatusUseCase {
  constructor(
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
    private readonly translator: Translator,
  ) {}

  async execute(cohortId: string): Promise<ToggleCohortStatusResult> {
    const existingCohort = await this.cohortRepo.getById(cohortId)

    if (!existingCohort) {
      return Left.create({
        code: "cohort_not_found" as const,
        message: await this.translator.t("common.errors.cohort_does_not_exist"),
        status: HttpStatus.NOT_FOUND,
      })
    }

    const startDate = moment(existingCohort.startDate)
    const isCohortStarted = startDate.isBefore(moment.now())

    await this.cohortRepo.save({
      ...existingCohort,
      updatedAt: new Date(),
      ...(existingCohort.status === "finished"
        ? {
            endDate: undefined,
            status: isCohortStarted ? "incoming" : "ongoing",
          }
        : {
            endDate: new Date(),
            status: "finished",
          }),
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.cohort_status_updated_successfully",
      ),
      payload: { cohortId },
    })
  }
}
