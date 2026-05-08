import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common"
import {
  ClassConstructor,
  plainToInstance,
  Transform,
  Type,
} from "class-transformer"
import { IsDate, IsEnum, IsInt, IsString, validate } from "class-validator"
import { Translator } from "src/modules/translator/translator.service"

export type AnalyticsDataDto =
  | ChangeVisibilityAnalyticsDto
  | IdleAnalyticsDto
  | LoadPageAnalyticsDto
  | UnloadPageAnalyticsDto

export class BaseAnalyticsDataDto {
  @IsDate()
  @Type(() => Date)
  initiatedAt: Date

  @IsString()
  pathname: string
}

export class ChangeVisibilityAnalyticsDto extends BaseAnalyticsDataDto {
  @IsString()
  readonly activity = "change-visibility" as const

  @IsEnum(["visible", "hidden"])
  visibilityState: "hidden" | "visible"
}

export class IdleAnalyticsDto extends BaseAnalyticsDataDto {
  @IsString()
  readonly activity = "idle" as const

  @IsInt()
  @Transform(({ value }) => parseInt(value))
  idleDuration: number

  @IsDate()
  @Type(() => Date)
  startedAt: Date
}

export class LoadPageAnalyticsDto extends BaseAnalyticsDataDto {
  @IsString()
  readonly activity = "load-page" as const
}

export class UnloadPageAnalyticsDto extends BaseAnalyticsDataDto {
  @IsString()
  readonly activity = "unload-page" as const
}

@Injectable()
export class AnalyticsDataPipe implements PipeTransform {
  constructor(private readonly translator: Translator) {}

  async transform(value: any): Promise<AnalyticsDataDto> {
    if (!value || !value.activity) {
      throw new BadRequestException("Activity field is required")
    }

    let dtoClass
    switch (value.activity) {
      case "change-visibility":
        dtoClass = ChangeVisibilityAnalyticsDto
        break
      case "idle":
        dtoClass = IdleAnalyticsDto
        break
      case "load-page":
        dtoClass = LoadPageAnalyticsDto
        break
      case "unload-page":
        dtoClass = UnloadPageAnalyticsDto
        break
      default:
        throw new BadRequestException(`Invalid activity: ${value.activity}`)
    }

    const object = plainToInstance(
      dtoClass as ClassConstructor<AnalyticsDataDto>,
      value,
    )

    const errors = await validate(object)

    if (errors.length > 0) {
      throw new BadRequestException({
        code: "invalid_input" as const,
        message: await this.translator.t("common.errors.invalid_input"),
        payload: errors.reduce((previous, current) => {
          const constraints = current.constraints as object
          const firstItem = Object.entries(constraints).at(0)
          const value = firstItem ? firstItem[1] : ""
          return { ...previous, [current.property]: value }
        }, {}),
      })
    }

    return object
  }
}
