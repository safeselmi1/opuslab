import { HttpStatus, Injectable } from "@nestjs/common"
import { Inject } from "@nestjs/common/decorators/core"
import * as moment from "moment/moment"
import { Translator } from "src/modules/translator/translator.service"

import { IEventHub } from "../../../providers/event-hub"
import { Providers, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IVoucherRepo } from "../config/i-voucher.repo"
import {
  ISubmitVoucherUseCase,
  SubmitVoucherArgs,
  SubmitVoucherResult,
} from "./i-submit-voucher-use-case"

@Injectable()
export class SubmitVoucherUseCase implements ISubmitVoucherUseCase {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.voucher) private readonly voucherRepo: IVoucherRepo,
    @Inject(Providers.eventHub) private readonly eventHub: IEventHub,
    private readonly translator: Translator,
  ) {}

  async execute(args: SubmitVoucherArgs): Promise<SubmitVoucherResult> {
    const existingVoucher = await this.voucherRepo.get({
      code: args.code,
      studentId: args.studentId,
    })

    if (!existingVoucher)
      return Left.create({
        code: "invalid_expired_voucher" as const,
        message: await this.translator.t(
          "common.errors.invalid_expired_voucher",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    if (moment().isAfter(existingVoucher.expiresIn))
      return Left.create({
        code: "invalid_expired_voucher" as const,
        message: await this.translator.t(
          "common.errors.invalid_expired_voucher",
        ),
        status: HttpStatus.BAD_REQUEST,
      })

    // TODO: this shouldn't be there. Throw an event instead
    for (const path of existingVoucher.paths) {
      const createdAt = new Date()
      await this.enrolledPathRepo.save({
        completedItemsCount: 0,
        createdAt,
        path,
        progressPointer: null,
        score: 0,
        student: args.studentId,
        updatedAt: createdAt,
      })

      await this.eventHub.send({
        activity: "start-path",
        createdAt: new Date(),
        payload: {
          pathId: path,
          studentId: args.studentId,
        },
      })
    }

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.voucher_submitted_successfully",
      ),
      payload: {
        paths: existingVoucher.paths,
        studentId: args.studentId,
      },
    })
  }
}
