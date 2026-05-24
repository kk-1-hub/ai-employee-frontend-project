import { getBaseUrl } from './config';
import { request } from './request';

export interface InterviewSessionResponse {
  sessionId: string;
  wsUrl: string;
  expiresIn: number;
}

export interface InterviewSocketHandlers {
  onChunk?: (delta: string) => void;
  onDone?: (messageId: string, tokens: number) => void;
  onError?: (code: string, message: string) => void;
}

export function createInterviewSession(agentId: string): Promise<InterviewSessionResponse> {
  return request<InterviewSessionResponse>({
    method: 'POST',
    path: '/api/v1/interview/sessions',
    body: { agentId },
  });
}

function buildWsUrl(path: string): string {
  const base = getBaseUrl().replace(/\/$/, '').replace(/^http/, 'ws');
  const token = wx.getStorageSync('accessToken') as string | undefined;
  return `${base}${path}?token=${encodeURIComponent(token ?? '')}`;
}

export function connectInterviewSocket(path: string, handlers: InterviewSocketHandlers) {
  const socket = wx.connectSocket({ url: buildWsUrl(path) });

  socket.onMessage((event) => {
    const payload = JSON.parse(String(event.data)) as {
      type: string;
      delta?: string;
      messageId?: string;
      tokens?: number;
      code?: string;
      message?: string;
    };

    if (payload.type === 'ai_chunk' && payload.delta) handlers.onChunk?.(payload.delta);
    if (payload.type === 'ai_done') handlers.onDone?.(payload.messageId ?? '', payload.tokens ?? 0);
    if (payload.type === 'error') handlers.onError?.(payload.code ?? 'UNKNOWN', payload.message ?? 'unknown error');
  });

  return socket;
}
