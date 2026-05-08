import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Challenge } from "./challenge.domain"
import { ChallengeDTO } from "./challenge.dto"

@Injectable()
export class ChallengeMapper implements IMapper<Challenge, ChallengeDTO> {
  toDomain(raw: any): Challenge {
    return new Challenge(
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
      raw.category,
      raw.coverURL,
      raw.requiredScore,
      raw.score,
      raw.difficulty,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Challenge): ChallengeDTO {
    return new ChallengeDTO(
      domain.challengeId,
      domain.slug,
      domain.label,
      domain.description,
      domain.contentFileURL,
      domain.metaTags,
      domain.defaultLanguage,
      domain.category,
      domain.coverURL,
      domain.requiredScore,
      domain.score,
      domain.difficulty,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Challenge) {
    return {
      _id: new Types.ObjectId(domain.challengeId),
      category: domain.category,
      contentFileURL: domain.contentFileURL.map((contentFileURL) => ({
        content: contentFileURL.content,
        language: contentFileURL.language,
      })),
      coverURL: domain.coverURL,
      createdAt: domain.createdAt,
      defaultLanguage: domain.defaultLanguage,
      deletedAt: domain.deletedAt,
      description: domain.description.map((description) => ({
        content: description.content,
        language: description.language,
      })),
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
      requiredScore: domain.requiredScore,
      score: domain.score,
      slug: domain.slug,
      updatedAt: domain.updatedAt,
    }
  }
}
