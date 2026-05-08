import { BadRequestException } from "@nestjs/common"
import { ValidationError } from "class-validator"

type UseCaseError = {
  failureType: string
  property: string
}

type UseCaseErrorPayload = {
  errors: Record<string, UseCaseError>
  useCaseName: string
}

const getErrorPayload = (
  errors: Array<ValidationError>,
): UseCaseErrorPayload => {
  const result: Record<string, UseCaseError> = {}

  const useCaseName = errors[0].target?.constructor?.name || "Unknown"
  const extractErrors = (
    errs: Array<ValidationError>,
    parentPropertyPath?: string,
  ) => {
    for (const error of errs) {
      const fullPropertyPath = parentPropertyPath
        ? `${parentPropertyPath}.${error.property}`
        : error.property

      if (error.children && error.children.length > 0) {
        extractErrors(error.children, fullPropertyPath)
        continue
      }

      const constraints = error.constraints || {}
      for (const [failureType] of Object.entries(constraints)) {
        result[fullPropertyPath] = { failureType, property: fullPropertyPath }
      }
    }
  }

  extractErrors(errors)
  return { errors: result, useCaseName }
}

export const validationPipeOptions = {
  exceptionFactory: (errors: ValidationError[]) => {
    const { errors: payload, useCaseName } = getErrorPayload(errors)
    return new BadRequestException({
      code: "invalid_input",
      payload,
      useCaseName,
    })
  },
  stopAtFirstError: true,
  transform: true,
}
