import { Material } from "./material.domain"

export type GetMaterialArgs = {
  cohortId: string
  materialId: string
}

export interface IMaterialRepo {
  get(args: GetMaterialArgs): Promise<Material | null>
  listByCohortId(cohortId: string): Promise<Array<Material>>
  save(args: Material): Promise<void>
}
