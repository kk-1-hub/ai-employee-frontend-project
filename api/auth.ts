import { request } from './request';

export interface Account {
  id: string;
  openId: string;
  unionId?: string | null;
  phone?: string | null;
  nickname?: string | null;
  avatarUrl?: string | null;
  status: 'active' | 'banned';
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  account: Account;
  isNewUser: boolean;
}

export interface MeResponse {
  account: Account;
  userProfile: unknown | null;
  developerProfile: unknown | null;
  role: 'user' | 'developer' | 'both';
}

function wxLogin(): Promise<string> {
  return new Promise((resolve, reject) => {
    wx.login({
      success: (res) => {
        if (res.code) resolve(res.code);
        else reject(new Error('wx.login did not return code'));
      },
      fail: reject,
    });
  });
}

export async function loginWithWechat(): Promise<LoginResponse> {
  const code = await wxLogin();
  const session = await request<LoginResponse>({
    method: 'POST',
    path: '/api/v1/auth/wechat/login',
    body: { code },
    auth: false,
  });
  wx.setStorageSync('accessToken', session.accessToken);
  wx.setStorageSync('refreshToken', session.refreshToken);
  return session;
}

export async function refreshAccessToken(): Promise<string> {
  const refreshToken = wx.getStorageSync('refreshToken') as string | undefined;
  const result = await request<{ accessToken: string }>({
    method: 'POST',
    path: '/api/v1/auth/refresh',
    body: { refreshToken },
    auth: false,
  });
  wx.setStorageSync('accessToken', result.accessToken);
  return result.accessToken;
}

export function getMe(): Promise<MeResponse> {
  return request<MeResponse>({ path: '/api/v1/me' });
}

export function getMeQuiet(): Promise<MeResponse> {
  return request<MeResponse>({ path: '/api/v1/me', silentAuthError: true });
}

export async function logout(): Promise<void> {
  const refreshToken = wx.getStorageSync('refreshToken') as string | undefined;
  await request<{ status: 'ok' }>({
    method: 'POST',
    path: '/api/v1/auth/logout',
    body: { refreshToken },
  });
  wx.removeStorageSync('accessToken');
  wx.removeStorageSync('refreshToken');
}
