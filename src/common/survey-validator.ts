import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator"

@ValidatorConstraint({ async: false })
class IsSurveyOptionConstraint implements ValidatorConstraintInterface {
  defaultMessage(args: ValidationArguments) {
    return "Each item must be a tuple [string, number]"
  }

  validate(value: any, args: ValidationArguments) {
    return (
      Array.isArray(value) &&
      value.length === 2 &&
      typeof value[0] === "string" &&
      typeof value[1] === "number"
    )
  }
}

export function IsSurveyOption(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      constraints: [],
      options: validationOptions,
      propertyName: propertyName,
      target: object.constructor,
      validator: IsSurveyOptionConstraint,
    })
  }
}
