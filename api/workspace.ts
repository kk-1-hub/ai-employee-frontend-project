import { request } from './request';

interface SubscriptionAgent {
  id: string;
  name: string;
  shortName: string | null;
  category: string | null;
  level: string;
}

export interface SubscriptionItem {
  subscriptionId: string;
  agentId: string;
  status: string;
  expiresAt: string | null;
  agent: SubscriptionAgent | null;
  today: {
    replies: number;
    conversionRate: number;
    tokens: number;
  };
}

export interface WorkLogItem {
  id: number;
  subscriptionId: string;
  taskType: string;
  tokens: number;
  metadata: Record<string, unknown>;
  conversionValue: string | null;
  occurredAt: string;
}

export function fetchMySubscriptions() {
  return request<{ items: SubscriptionItem[] }>({ path: '/api/v1/me/subscriptions' });
}

export function fetchSubscription(subscriptionId: string) {
  return request<{ subscription: SubscriptionItem }>({
    path: `/api/v1/me/subscriptions/${subscriptionId}`,
  });
}

export function fetchSubscriptionWorkLogs(subscriptionId: string) {
  return request<{ items: WorkLogItem[] }>({
    path: `/api/v1/me/subscriptions/${subscriptionId}/work-logs`,
  });
}

export function renewSubscription(subscriptionId: string) {
  return request<{ order: unknown }>({
    method: 'POST',
    path: `/api/v1/me/subscriptions/${subscriptionId}/renew`,
  });
}

export function cancelSubscription(subscriptionId: string) {
  return request<{ subscription: unknown }>({
    method: 'POST',
    path: `/api/v1/me/subscriptions/${subscriptionId}/cancel`,
  });
}

export function reviewSubscription(subscriptionId: string, input: { rating: number; content?: string }) {
  return request<{ review: unknown }>({
    method: 'POST',
    path: `/api/v1/me/subscriptions/${subscriptionId}/reviews`,
    body: input,
  });
}
