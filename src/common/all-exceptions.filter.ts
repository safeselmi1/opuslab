import * as process from "node:process"

import {
  All,
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  Scope,
} from "@nestjs/common"
import { HttpAdapterHost } from "@nestjs/core"
import * as Sentry from "@sentry/node"
import { Response } from "express"
import { Translator } from "src/modules/translator/translator.service"

const defaultCodeIndexer = {
  [HttpStatus.FORBIDDEN]: "resource_access_forbidden",
  [HttpStatus.INTERNAL_SERVER_ERROR]: "internal_server_error",
  [HttpStatus.NOT_FOUND]: "resource_not_found",
} as Record<HttpStatus, string>

@Catch()
@Injectable({ scope: Scope.REQUEST })
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger: Logger = new Logger(All.name)

  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private readonly translator: Translator,
  ) {}

  async catch(exception: any, host: ArgumentsHost) {
    const httpAdapter = this.httpAdapterHost.httpAdapter
    const context = host.switchToHttp()
    const response = context.getResponse<Response>()
    console.log(exception)

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR

    if (httpStatus === HttpStatus.INTERNAL_SERVER_ERROR) {
      if (process.env.ENV === "development") this.logger.error(exception)
      Sentry.captureException(exception)
    }

    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : undefined
    const payload = await this.handlePayload(exceptionResponse)
    const code = this.handleExceptionCode(exceptionResponse, httpStatus)
    const message = this.handleExceptionMessage(exceptionResponse, httpStatus)
    const responseBody = { code, message, payload, status: httpStatus }

    httpAdapter.reply(response, responseBody, httpStatus)
  }

  private handleExceptionCode(response: any, status: HttpStatus) {
    return response instanceof Object
      ? Object.keys(response).includes("code")
        ? response["code"]
        : defaultCodeIndexer[status]
      : defaultCodeIndexer[status]
  }

  private handleExceptionMessage(response: any, status: HttpStatus) {
    return status === HttpStatus.INTERNAL_SERVER_ERROR
      ? "Uh-oh! Something went wrong on our end.\n" +
          "We're working to fix it as soon as possible.\n" +
          "Please try again or check back later."
      : typeof response === "object"
        ? Object.keys(response).includes("message")
          ? response["message"]
          : "Unknown error occurred"
        : response
  }

  private async handlePayload(response: any) {
    if (
      response &&
      typeof response === "object" &&
      "payload" in response &&
      typeof response.payload === "object"
    ) {
      const useCaseName = response.useCaseName as string
      const payload = response.payload as Record<string, any>
      const result: Record<string, string> = {}

      for (const [key, err] of Object.entries(payload)) {
        if (typeof err === "object" && err !== null) {
          const path = `validations.${useCaseName}.${err.property}.${err.failureType}`
          const translatedMsg = await this.translator.t(path)

          result[key] =
            translatedMsg === path ? "An unknown error occurred" : translatedMsg
        }
      }

      return result
    }

    return undefined
  }
}
