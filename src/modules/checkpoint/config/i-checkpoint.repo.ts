import { Checkpoint } from "./checkpoint.domain"

export type GetCheckpointByIdArgs = {
  checkpointId: string
  language?: string
}

export interface ICheckpointRepo {
  getById(args: GetCheckpointByIdArgs): Promise<Checkpoint | null>
  save(args: Checkpoint): Promise<void>
}
