export type Id = string;

export interface ApiFieldError {
  field: string;
  message: string;
}

export interface Owner {
  _id: Id;
  name: string;
  avatarUrl: string | null;
}

export interface PublicUser {
  _id: Id;
  name: string;
  avatarUrl: string | null;
  articlesCount: number;
  subscribersCount?: number;
}

export interface Me {
  _id: Id;
  name: string;
  email: string;
  avatarUrl: string | null;
  articlesCount: number;
  savedArticles: Id[];
  subscriptions: Id[];
}

export interface Article {
  _id: Id;
  title: string;
  text: string;
  img: string;
  date: string;
  owner: Owner;
  bookmarksCount: number;
}

export interface Page<T> {
  data: T[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface ApiErrorPayload {
  message: string;
  errors?: ApiFieldError[];
}

export interface HealthResponse {
  status: "ok";
}
