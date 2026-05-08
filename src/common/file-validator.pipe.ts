import { HttpException, HttpStatus, ParseFilePipeBuilder } from "@nestjs/common"

type FilePipeValidatorArgs = {
  fileType: RegExp | string
  maxSize: number
}

export const fileValidatorPipe = ({
  fileType,
  maxSize,
}: FilePipeValidatorArgs) =>
  new ParseFilePipeBuilder()
    .addFileTypeValidator({ fileType })
    .addMaxSizeValidator({ maxSize })
    .build({
      exceptionFactory: (error) => {
        throw new HttpException(
          {
            code: "invalid_file",
            message: error,
          },
          HttpStatus.BAD_REQUEST,
        )
      },
    })
    .getValidators()
