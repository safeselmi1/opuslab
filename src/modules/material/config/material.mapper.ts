import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Material } from "./material.domain"
import { MaterialDTO } from "./material.dto"

@Injectable()
export class MaterialMapper implements IMapper<Material, MaterialDTO> {
  toDomain(raw: any): Material {
    return new Material(
      raw.material.toString(),
      raw.followUpSession.toString(),
      raw.cohort.toString(),
      new Date(raw.deadline),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Material): MaterialDTO {
    return new MaterialDTO(
      domain.material,
      domain.followUpSession,
      domain.cohort,
      domain.deadline,
    )
  }

  toPersistence(domain: Material) {
    return {
      cohort: new Types.ObjectId(domain.cohort),
      deadline: domain.deadline,
      deletedAt: domain.deletedAt,
      followUpSession: new Types.ObjectId(domain.followUpSession),
      material: new Types.ObjectId(domain.material),
    }
  }
}
