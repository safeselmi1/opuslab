import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { Skill } from "./skill.domain"
import { SkillDTO } from "./skill.dto"

@Injectable()
export class SkillMapper implements IMapper<Skill, SkillDTO> {
  toDomain(raw: any): Skill {
    return new Skill(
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
      raw.score,
      raw.difficulty,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: Skill): SkillDTO {
    return new SkillDTO(
      domain.skillId,
      domain.slug,
      domain.label,
      domain.contentFileURL,
      domain.metaTags,
      domain.defaultLanguage,
      domain.score,
      domain.difficulty,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: Skill) {
    return {
      _id: new Types.ObjectId(domain.skillId),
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
