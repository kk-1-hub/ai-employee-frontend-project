import { request } from './request';

export interface Order {
  id: string;
  userId: string;
  agentId: string;
  pricingId: string;
  mode: string;
  amount: string;
  period: number;
  status: 'pending_payment' | 'paid' | 'cancelled' | 'refunded';
}

export interface WechatPayParams {
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
}

export async function createOrder(input: { agentId: string; pricingId: string; period?: number }) {
  return request<{ order: Order }>({
    method: 'POST',
    path: '/api/v1/orders',
    body: {
      agentId: input.agentId,
      pricingId: input.pricingId,
      period: input.period ?? 1,
    },
  });
}

export function createWechatPay(orderId: string) {
  return request<WechatPayParams>({
    method: 'POST',
    path: `/api/v1/orders/${orderId}/pay/wechat`,
  });
}
