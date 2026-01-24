import { InternalAxiosRequestConfig } from "axios";

export type TokenGetter = () => string | null;

export type RefreshFunction = () => Promise<string>;

export interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
