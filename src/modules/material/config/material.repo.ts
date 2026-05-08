import { Inject, Injectable } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model, Types } from "mongoose"
import { IMapper } from "src/common/mapper"
import { Mappers, Models } from "src/utils/constants"

import { MaterialDocument } from "../../../../database/mongo/models/material"
import { formatPersistence } from "../../../utils/format-persistence"
import { GetMaterialArgs, IMaterialRepo } from "./i-material.repo"
import { Material } from "./material.domain"
import { MaterialDTO } from "./material.dto"

@Injectable()
export class MaterialRepo implements IMaterialRepo {
  constructor(
    @InjectModel(Models.materials)
    private readonly materialModel: Model<MaterialDocument>,
    @Inject(Mappers.material)
    private readonly materialMapper: IMapper<Material, MaterialDTO>,
  ) {}

  async get(args: GetMaterialArgs): Promise<Material | null> {
    const existingMaterial = await this.materialModel.findOne({
      cohort: new Types.ObjectId(args.cohortId),
      deletedAt: { $exists: false },
      material: new Types.ObjectId(args.materialId),
    })

    return existingMaterial
      ? this.materialMapper.toDomain(existingMaterial)
      : null
  }

  async listByCohortId(cohortId: string): Promise<Array<Material>> {
    const materials = await this.materialModel.find({
      cohort: new Types.ObjectId(cohortId),
      deletedAt: { $exists: false },
    })

    return materials.map((material) => this.materialMapper.toDomain(material))
  }

  async save(args: Material): Promise<void> {
    await this.materialModel.findOneAndUpdate(
      {
        cohort: new Types.ObjectId(args.cohort),
        material: new Types.ObjectId(args.material),
      },
      formatPersistence(this.materialMapper.toPersistence(args)),
      { new: true, upsert: true },
    )
  }
}
