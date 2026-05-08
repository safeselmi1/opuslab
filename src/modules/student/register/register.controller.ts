import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  Res,
} from "@nestjs/common"
import { Response } from "express"
import { Routes, UseCases } from "src/utils/constants"

import { IRegisterUseCase } from "./i-register-use-case"
import { RegisterArgs } from "./register-args"

@Controller(Routes.students)
export class StudentController {
  constructor(
    @Inject(UseCases.student)
    private readonly registerUseCase: IRegisterUseCase,
  ) {}

  @Post(Routes.register)
  async register(@Body() args: RegisterArgs, @Res() res: Response) {
    const createdStudent = await this.registerUseCase.execute(args)

    if (createdStudent.isLeft()) {
      const { code, message, status } = createdStudent.error
      throw new HttpException({ code, message }, status)
    }

    return res.status(HttpStatus.CREATED).json(createdStudent.value)
  }
}
