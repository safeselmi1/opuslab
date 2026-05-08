import { Injectable } from "@nestjs/common"
import { S3 } from "aws-sdk"
import * as crypto from "crypto"

import { IFileService, UploadFileArgs } from "./i-file.services"

@Injectable()
export class FileS3Service implements IFileService {
  async uploadFile(args: UploadFileArgs): Promise<string> {
    const uploadResult = await this.uploadToS3(args.dataBuffer, args.fileName)
    return uploadResult.Location
  }

  private async uploadToS3(dataBuffer: Buffer, fileName: string) {
    const s3 = new S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      region: process.env.AWS_REGION,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    })

    return await s3
      .upload({
        ACL: "public-read",
        Body: dataBuffer,
        Bucket: String(process.env.BUCKET_NAME),
        Key: `${crypto.randomUUID()}-${fileName}`,
      })
      .promise()
  }
}
