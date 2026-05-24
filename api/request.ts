import { getBaseUrl } from './config';
import { ApiError, type ApiErrorEnvelope } from './errors';

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  auth?: boolean;
  silentAuthError?: boolean;
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const base = getBaseUrl().replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  if (!query) return base + p;

  const qs = Object.entries(query)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');

  return base + p + (qs ? `?${qs}` : '');
}

function getToken(): string | undefined {
  try {
    return wx.getStorageSync('accessToken') || undefined;
  } catch {
    return undefined;
  }
}

function clearToken() {
  try {
    wx.removeStorageSync('accessToken');
    wx.removeStorageSync('refreshToken');
  } catch {
    // Ignore storage cleanup errors.
  }
}

export function request<T>(opts: RequestOptions): Promise<T> {
  const url = buildUrl(opts.path, opts.query);
  const header: Record<string, string> = { 'content-type': 'application/json' };

  if (opts.auth !== false) {
    const token = getToken();
    if (token) header.authorization = `Bearer ${token}`;
  }

  return new Promise<T>((resolve, reject) => {
    wx.request({
      url,
      method: opts.method ?? 'GET',
      data: opts.body as string | WechatMiniprogram.IAnyObject | ArrayBuffer | undefined,
      header,
      success: (res) => {
        const status = res.statusCode ?? 0;
        if (status >= 200 && status < 300) {
          resolve(res.data as T);
          return;
        }

        if (status === 401 && opts.auth !== false) {
          clearToken();
        }

        const envelope = (res.data as ApiErrorEnvelope) ?? {
          code: 'UNKNOWN',
          message: `HTTP ${status}`,
          traceId: 'no-trace',
        };
        if (status === 401 && opts.silentAuthError) {
          reject(new ApiError(status, envelope));
          return;
        }

        reject(new ApiError(status, envelope));
      },
      fail: (err) => {
        reject(
          new ApiError(0, {
            code: 'NETWORK',
            message: err.errMsg ?? 'network error',
            traceId: 'no-trace',
          }),
        );
      },
    });
  });
}
