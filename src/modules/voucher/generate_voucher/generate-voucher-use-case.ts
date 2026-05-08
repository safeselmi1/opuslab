import { HttpStatus, Injectable } from "@nestjs/common"
import { Inject } from "@nestjs/common/decorators/core"
import * as moment from "moment/moment"
import { Translator } from "src/modules/translator/translator.service"

import { Events, Repos } from "../../../utils/constants"
import { Left, Right } from "../../../utils/either"
import { generateTimestampCode } from "../../../utils/generate-timestamp-code"
import { IEnrolledPathRepo } from "../../enrolled_path/config/i-enrolled-path.repo"
import { IPathRepo } from "../../path/config/i-path.repo"
import { IUserRepo } from "../../user/config/i-user.repo"
import { IVoucherRepo } from "../config/i-voucher.repo"
import {
  GenerateVoucherArgs,
  GenerateVoucherResult,
  IGenerateVoucherUseCase,
} from "./i-generate-voucher-use-case"
import { IVoucherGeneratedEvent } from "./voucher-generated.event"

@Injectable()
export class GenerateVoucherUseCase implements IGenerateVoucherUseCase {
  constructor(
    @Inject(Repos.enrolledPath)
    private readonly enrolledPathRepo: IEnrolledPathRepo,
    @Inject(Repos.user) private readonly userRepo: IUserRepo,
    @Inject(Repos.path) private readonly pathRepo: IPathRepo,
    @Inject(Events.voucherGenerated)
    private readonly voucherGeneratedEvent: IVoucherGeneratedEvent,
    @Inject(Repos.voucher) private readonly voucherRepo: IVoucherRepo,
    private readonly translator: Translator,
  ) {}

  async execute(args: GenerateVoucherArgs): Promise<GenerateVoucherResult> {
    const existingStudent = await this.userRepo.getById(args.studentId)
    if (!existingStudent)
      return Left.create({
        code: "user_not_found" as const,
        message: await this.translator.t("common.errors.student_not_found"),
        status: HttpStatus.NOT_FOUND,
      })

    for (const path of args.paths) {
      const existingPath = await this.pathRepo.getById({ pathId: path })
      if (!existingPath)
        return Left.create({
          code: "path_not_found",
          message: `path ${path} not found`,
          status: HttpStatus.NOT_FOUND,
        })

      const existingEnrolledPath = await this.enrolledPathRepo.get({
        pathId: path,
        studentId: args.studentId,
      })

      if (existingEnrolledPath)
        return Left.create({
          code: "already_enrolled" as const,
          message: await this.translator.t(
            "common.errors.student_already_enrolled",
          ),
          status: HttpStatus.CONFLICT,
        })
    }

    const voucherCode = generateTimestampCode()
    const expiresIn = moment().add(process.env.VOUCHER_EXPIRATION_DAYS, "days")

    await this.voucherRepo.save({
      code: voucherCode,
      createdAt: new Date(),
      deleteAt: undefined,
      expiresIn: expiresIn.toDate(),
      paths: args.paths,
      student: args.studentId,
    })

    await this.voucherGeneratedEvent.newVoucherGenerated({
      code: voucherCode,
      expiresIn: expiresIn.valueOf(),
      paths: args.paths,
      studentId: args.studentId,
    })

    return Right.create({
      isSuccess: true,
      message: await this.translator.t(
        "common.success.voucher_generated_successfully",
      ),
      payload: { paths: args.paths, studentId: args.studentId },
    })
  }
}
