import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { PathItem } from "./path-item.domain"
import { PathItemDTO } from "./path-item.dto"

@Injectable()
export class PathItemMapper implements IMapper<PathItem, PathItemDTO> {
  toDomain(raw: any): PathItem {
    return new PathItem(
      raw._id.toString(),
      raw.path.toString(),
      raw.entity.toString(),
      raw.entityType,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
      raw.prevItem && raw.prevItem.toString(),
      raw.nextItem && raw.nextItem.toString(),
    )
  }

  toDTO(domain: PathItem): PathItemDTO {
    return new PathItemDTO(
      domain.pathItemId,
      domain.path,
      domain.entity,
      domain.entityType,
      domain.createdAt,
      domain.updatedAt,
      domain.prevItem,
      domain.nextItem,
    )
  }

  toPersistence(domain: PathItem) {
    return {
      _id: new Types.ObjectId(domain.pathItemId),
      createdAt: domain.createdAt,
      deletedAt: domain.deletedAt,
      entity: new Types.ObjectId(domain.entity),
      entityType: domain.entityType,
      nextItem: domain.nextItem
        ? new Types.ObjectId(domain.nextItem)
        : undefined,
      path: new Types.ObjectId(domain.path),
      prevItem: domain.prevItem
        ? new Types.ObjectId(domain.prevItem)
        : undefined,
      updatedAt: domain.updatedAt,
    }
  }
}
