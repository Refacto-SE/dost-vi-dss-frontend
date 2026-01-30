import { InternalAxiosRequestConfig } from "axios";

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  correlationId: string;
  timestamp: string;
  path: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiPaginationMeta {
  page: number;
  limit: number;
  itemCount: number;
  pageCount: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export type TokenGetter = () => string | null;
export type RefreshFunction = () => Promise<string>;

export interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
