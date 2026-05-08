import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from "@nestjs/common"
import { Types } from "mongoose"
import { Translator } from "src/modules/translator/translator.service"

@Injectable()
export class ValidateMongoId implements PipeTransform {
  constructor(private readonly translator: Translator) {}

  async transform(
    value: any,
    metadata: ArgumentMetadata,
  ): Promise<Types.ObjectId> {
    if (!value) {
      throw new BadRequestException({
        code: "invalid_input" as const,
        message: await this.translator.t("common.errors.invalid_input"),
        payload: { [metadata.data as string]: `${metadata.data} is required` },
      })
    }

    const validObjectId = Types.ObjectId.isValid(value)
    if (!validObjectId) {
      throw new BadRequestException({
        code: "invalid_input" as const,
        message: await this.translator.t("common.errors.invalid_input"),
        payload: {
          [metadata.data as string]: `${metadata.data} must be a valid mongodb id`,
        },
      })
    }

    return value
  }
}
