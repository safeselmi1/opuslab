import * as process from "node:process"

import { BlobServiceClient } from "@azure/storage-blob"
import { Injectable } from "@nestjs/common"

import { IFileService, UploadFileArgs } from "./i-file.services"

@Injectable()
export class FileBlobAzure implements IFileService {
  async uploadFile(args: UploadFileArgs): Promise<string> {
    return await this.uploadToBlobStorage(args.dataBuffer, args.fileName)
  }

  private async uploadToBlobStorage(dataBuffer: Buffer, fileName: string) {
    const blob = BlobServiceClient.fromConnectionString(
      String(process.env.AZURE_STORAGE_CONNECTION_STRING),
    )

    const container = blob.getContainerClient(
      String(process.env.BLOB_STORAGE_CONTAINER_NAME),
    )

    const block = container.getBlockBlobClient(fileName)
    await block.uploadData(dataBuffer)
    return block.url
  }
}
