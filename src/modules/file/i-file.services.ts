export interface IFileService {
  uploadFile(args: UploadFileArgs): Promise<string>
}

export type UploadFileArgs = {
  dataBuffer: Buffer
  fileName: string
}
