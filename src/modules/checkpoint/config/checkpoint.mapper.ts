import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Checkpoint } from "./checkpoint.domain"
import { CheckpointDTO } from "./checkpoint.dto"

@Injectable()
export class CheckpointMapper implements IMapper<Checkpoint, CheckpointDTO> {
  toDomain(raw: any): Checkpoint {
    return new Checkpoint(
      raw._id.toString(),
      raw.slug,
      raw.label.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.contentFileURL.map((item: any) => ({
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
      raw.difficulty,
      raw.score,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Checkpoint): CheckpointDTO {
    return new CheckpointDTO(
      domain.checkpointId,
      domain.slug,
      domain.label,
      domain.contentFileURL,
      domain.metaTags,
      domain.defaultLanguage,
      domain.difficulty,
      domain.score,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Checkpoint) {
    return {
      _id: new Types.ObjectId(domain.checkpointId),
      contentFileURL: domain.contentFileURL.map((contentFileURL) => ({
        content: contentFileURL.content,
        language: contentFileURL.language,
      })),
      createdAt: domain.createdAt,
      defaultLanguage: domain.defaultLanguage,
      deletedAt: domain.deletedAt,
      difficulty: domain.difficulty,
      label: domain.label.map((label) => ({
        content: label.content,
        language: label.language,
      })),
      metaTags: domain.metaTags.map((metaTag) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      score: domain.score,
      slug: domain.slug,
      updatedAt: domain.updatedAt,
    }
  }
}
