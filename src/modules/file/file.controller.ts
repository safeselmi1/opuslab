import {
  Controller,
  Inject,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common"
import { FileInterceptor } from "@nestjs/platform-express"
import { ConfirmedGuard } from "src/common/confirmed.guard"
import { fileValidatorPipe } from "src/common/file-validator.pipe"
import {
  imagesMimeTypeRegex,
  oneMegabyte,
  Routes,
  UseCases,
} from "src/utils/constants"

import { IFileService } from "./i-file.services"

@Controller(Routes.files)
@UseGuards(new ConfirmedGuard())
export class FileController {
  constructor(
    @Inject(UseCases.fileBlobAzure) private readonly fileService: IFileService,
  ) {}

  @Post(Routes.images)
  @UseInterceptors(FileInterceptor("image"))
  async uploadImage(
    @UploadedFile(
      new ParseFilePipe({
        validators: fileValidatorPipe({
          fileType: imagesMimeTypeRegex,
          maxSize: oneMegabyte,
        }),
      }),
    )
    file: Express.Multer.File,
  ) {
    const uploadedFile = await this.fileService.uploadFile({
      dataBuffer: file.buffer,
      fileName: file.originalname,
    })

    return { fileUrl: uploadedFile }
  }

  @Post(Routes.mdFiles)
  @UseInterceptors(FileInterceptor("md-file"))
  async uploadMDFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: fileValidatorPipe({
          fileType: "text/markdown",
          maxSize: oneMegabyte,
        }),
      }),
    )
    file: Express.Multer.File,
  ) {
    const uploadedFile = await this.fileService.uploadFile({
      dataBuffer: file.buffer,
      fileName: file.originalname,
    })

    return { fileUrl: uploadedFile }
  }

  @Post(Routes.zipFiles)
  @UseInterceptors(FileInterceptor("zip-file"))
  async uploadZipFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: fileValidatorPipe({
          fileType: "application/zip",
          maxSize: oneMegabyte * 10,
        }),
      }),
    )
    file: Express.Multer.File,
  ) {
    const uploadedFile = await this.fileService.uploadFile({
      dataBuffer: file.buffer,
      fileName: file.originalname,
    })

    return { fileUrl: uploadedFile }
  }
}
