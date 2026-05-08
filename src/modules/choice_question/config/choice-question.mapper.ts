import { Injectable } from "@nestjs/common"
import { Types } from "mongoose"
import { IMapper } from "src/common/mapper"

import { ChoiceQuestion } from "./choice-question.domain"
import { ChoiceQuestionDTO } from "./choice-question.dto"

@Injectable()
export class ChoiceQuestionMapper
  implements IMapper<ChoiceQuestion, ChoiceQuestionDTO>
{
  toDomain(raw: any): ChoiceQuestion {
    return new ChoiceQuestion(
      raw._id.toString(),
      raw.headline.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.options.map((option: Array<any>) =>
        option.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      raw.metaTags.map((metaTag: Array<any>) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      raw.correctOptions,
      raw.correctAnswerFeedback.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.wrongAnswerFeedback.map((item: any) => ({
        content: item.content,
        language: item.language,
      })),
      raw.hints.map((hint: any) => ({
        details: hint.details.map((detail: any) => ({
          content: detail.content,
          language: detail.language,
        })),
        requiredScore: hint.requiredScore,
      })),
      raw.defaultLanguage,
      raw.difficulty,
      raw.estimatedTime,
      raw.score,
      new Date(raw.createdAt),
      new Date(raw.updatedAt),
      raw.deletedAt && new Date(raw.deletedAt),
    )
  }

  toDTO(domain: ChoiceQuestion): ChoiceQuestionDTO {
    return new ChoiceQuestionDTO(
      domain.choiceQuestionId,
      domain.headline,
      domain.options,
      domain.metaTags,
      domain.correctOptions,
      domain.correctAnswerFeedback,
      domain.wrongAnswerFeedback,
      domain.hints,
      domain.defaultLanguage,
      domain.difficulty,
      domain.estimatedTime,
      domain.score,
      domain.createdAt,
      domain.updatedAt,
    )
  }

  toPersistence(domain: ChoiceQuestion) {
    return {
      _id: new Types.ObjectId(domain.choiceQuestionId),
      correctAnswerFeedback: domain.correctAnswerFeedback.map(
        (correctAnswerFeedback) => ({
          content: correctAnswerFeedback.content,
          language: correctAnswerFeedback.language,
        }),
      ),
      correctOptions: domain.correctOptions,
      createdAt: domain.createdAt,
      defaultLanguage: domain.defaultLanguage,
      deletedAt: domain.deletedAt,
      difficulty: domain.difficulty,
      estimatedTime: domain.estimatedTime,
      headline: domain.headline.map((headline) => ({
        content: headline.content,
        language: headline.language,
      })),
      hints: domain.hints.map((hint) => ({
        details: hint.details.map((detail) => ({
          content: detail.content,
          language: detail.language,
        })),
        requiredScore: hint.requiredScore,
      })),
      metaTags: domain.metaTags.map((metaTag) =>
        metaTag.map((translation) => ({
          content: translation.content,
          language: translation.language,
        })),
      ),
      options: domain.options.map((option) =>
        option.map((translation) => ({
          content: translation.content,
          language: translation.content,
        })),
      ),
      score: domain.score,
      updatedAt: domain.updatedAt,
      wrongAnswerFeedback: domain.wrongAnswerFeedback.map(
        (wrongAnswerFeedback) => ({
          content: wrongAnswerFeedback.content,
          language: wrongAnswerFeedback.language,
        }),
      ),
    }
  }
}
