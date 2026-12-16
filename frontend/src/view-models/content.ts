import type { Article as ApiArticle, Page, PublicUser } from "@/api/models";
import type {
  Article as LegacyArticle,
  Creator as LegacyCreator,
} from "@/data/mockData";
import { toPlainTextFromRichText } from "@/utils/article-text";

export type ArticleCardModel = {
  _id: string;
  title: string;
  imageUrl: string;
  excerpt: string;
  ownerName: string;
  ownerId: string;
};

export type CreatorCardModel = {
  _id: string;
  name: string;
  avatarUrl: string | null;
  articlesCount: number;
};

const normalizeWhitespace = (value: string): string =>
  value.replace(/\s+/gu, " ").trim();

const buildExcerpt = (value: string, maxLength = 88): string => {
  const normalized = normalizeWhitespace(toPlainTextFromRichText(value));
  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
};

export const mapApiArticleToCardModel = (
  article: ApiArticle,
): ArticleCardModel => {
  return {
    _id: article._id,
    title: article.title,
    imageUrl: article.img,
    excerpt: buildExcerpt(article.text),
    ownerName: article.owner.name,
    ownerId: article.owner._id,
  };
};

export const mapApiCreatorToCardModel = (
  creator: PublicUser,
): CreatorCardModel => {
  return {
    _id: creator._id,
    name: creator.name,
    avatarUrl: creator.avatarUrl,
    articlesCount: creator.articlesCount,
  };
};

export const mapLegacyArticleToCardModel = (
  article: LegacyArticle,
): ArticleCardModel => {
  return {
    _id: article.id,
    title: article.title,
    imageUrl: article.image,
    excerpt: buildExcerpt(article.description),
    ownerName: article.author,
    ownerId: article.id,
  };
};

export const mapLegacyCreatorToCardModel = (
  creator: LegacyCreator,
): CreatorCardModel => {
  return {
    _id: creator.id,
    name: creator.name,
    avatarUrl: creator.avatar || null,
    articlesCount: creator.articles,
  };
};

export const mapApiArticlePageToCardPage = (
  page: Page<ApiArticle>,
): Page<ArticleCardModel> => {
  return {
    ...page,
    data: page.data.map(mapApiArticleToCardModel),
  };
};

export const mapApiCreatorPageToCardPage = (
  page: Page<PublicUser>,
): Page<CreatorCardModel> => {
  return {
    ...page,
    data: page.data.map(mapApiCreatorToCardModel),
  };
};

type ArticleCardCompatibleInput =
  | ArticleCardModel
  | {
      id: string;
      title: string;
      description: string;
      author: string;
      image: string;
    };

export const toArticleCardModel = (
  input: ArticleCardCompatibleInput,
): ArticleCardModel => {
  if ("_id" in input) {
    return input;
  }

  return {
    _id: input.id,
    title: input.title,
    imageUrl: input.image,
    excerpt: buildExcerpt(input.description),
    ownerName: input.author,
    ownerId: input.id,
  };
};

type CreatorCardCompatibleInput =
  | CreatorCardModel
  | {
      id: string;
      name: string;
      avatar: string;
      articles: number;
    };

export const toCreatorCardModel = (
  input: CreatorCardCompatibleInput,
): CreatorCardModel => {
  if ("_id" in input) {
    return input;
  }

  return {
    _id: input.id,
    name: input.name,
    avatarUrl: input.avatar || null,
    articlesCount: input.articles,
  };
};
