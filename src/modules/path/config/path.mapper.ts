import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Path } from "./path.domain"
import { PathDTO } from "./path.dto"

@Injectable()
export class PathMapper implements IMapper<Path, PathDTO> {
  toDomain(raw: any): Path {
    return new Path(
      raw._id.toString(),
      raw.slug,
      raw.label.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.description.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.metaTags.map((metaTag: Array<any>) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      raw.defaultLanguage,
      raw.category,
      raw.coverURL,
      raw.itemsCount,
      raw.superSkillsCount,
      raw.skillsCount,
      raw.quizzesCount,
      raw.checkpointsCount,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Path): PathDTO {
    return new PathDTO(
      domain.pathId,
      domain.slug,
      domain.label,
      domain.description,
      domain.metaTags,
      domain.defaultLanguage,
      domain.category,
      domain.coverURL,
      domain.itemsCount,
      domain.superSkillsCount,
      domain.skillsCount,
      domain.quizzesCount,
      domain.checkpointsCount,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Path) {
    return {
      _id: new Types.ObjectId(domain.pathId),
      avatarURL: domain.coverURL,
      category: domain.category,
      checkpointsCount: domain.checkpointsCount,
      createdAt: domain.createdAt,
      defaultLanguage: domain.defaultLanguage,
      deletedAt: domain.deletedAt,
      description: domain.description.map((description) => ({
        content: description.content,
        language: description.language,
      })),
      itemsCount: domain.itemsCount,
      label: domain.label.map((label) => ({
        content: label.content,
        language: label.language,
      })),
      metaTags: domain.metaTags.map((metaTag) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.content,
        })),
      ),
      quizzesCount: domain.quizzesCount,
      skillsCount: domain.skillsCount,
      slug: domain.slug,
      superSkillsCount: domain.superSkillsCount,
      updatedAt: domain.updatedAt,
    }
  }
}
