import { request } from './request';

interface ApiPricing {
  id: string;
  mode: string;
  basePrice: string;
  description: string | null;
  isDefault: boolean;
}

interface ApiAgentCard {
  id: string;
  name: string;
  shortName: string | null;
  category: string | null;
  level: string;
  description: string | null;
  certBadge: boolean;
  rating: string;
  ratingCount: number;
  hireCount: number;
  developerName: string | null;
  developerLevel: string | null;
  pricing: ApiPricing[];
}

interface ApiAgentDetail {
  agent: ApiAgentCard & {
    capabilities: Array<{ label: string; value: string }>;
    canDo: string[];
    cannotDo: string[];
    platforms: string[];
    skills: string[];
  };
  pricing: ApiPricing[];
  reviews: Array<{
    id: string;
    rating: number;
    content: string | null;
    daysUsed: number | null;
    userName: string | null;
    userCompany: string | null;
    createdAt: string;
  }>;
}

interface AgentListResponse {
  items: ApiAgentCard[];
  total: number;
  page: number;
  page_size: number;
}

interface DiscoverHomeResponse {
  banners: unknown[];
  categories: string[];
  topDevelopers: unknown[];
  featuredAgents: ApiAgentCard[];
  solutions: unknown[];
}

function levelText(level: string): string {
  if (level === 'expert') return '专家';
  if (level === 'senior') return '高级';
  return '初级';
}

function developerLevelText(level: string | null): string {
  if (level === 'gold') return '金牌';
  if (level === 'silver') return '银牌';
  if (level === 'bronze') return '铜牌';
  return '待审核';
}

function modeName(mode: string): string {
  if (mode === 'monthly') return '包月';
  if (mode === 'daily') return '按天';
  if (mode === 'per_task') return '按任务';
  if (mode === 'base_plus') return '底薪+提成';
  return '纯提成';
}

function toLegacyAgent(agent: ApiAgentCard, detail?: ApiAgentDetail) {
  const prices = detail?.pricing ?? agent.pricing;
  const minPrice = Math.min(...prices.map((item) => Number(item.basePrice || 0)));

  return {
    id: agent.id,
    name: agent.name,
    shortName: agent.shortName ?? agent.name.slice(0, 2),
    category: agent.category ?? '',
    level: levelText(agent.level),
    developer: agent.developerName ?? '',
    developerLevel: developerLevelText(agent.developerLevel),
    companies: agent.hireCount,
    rating: Number(agent.rating),
    ratingRate: Math.round(Number(agent.rating) * 20 * 10) / 10,
    response: '3 秒',
    tokenPerDay: '约 8000',
    price: Number.isFinite(minPrice) ? minPrice : 0,
    cert: agent.certBadge,
    skills: detail?.agent.skills ?? [],
    billingTags: prices.map((item) => modeName(item.mode)),
    billingModes: prices.map((item) => ({
      id: item.id,
      name: modeName(item.mode),
      price: `${item.basePrice} 元`,
      desc: item.description ?? '',
    })),
    capabilities: detail?.agent.capabilities ?? [],
    canDo: detail?.agent.canDo ?? [],
    cannotDo: detail?.agent.cannotDo ?? [],
    platforms: detail?.agent.platforms ?? [],
    description: agent.description ?? '',
    reviews:
      detail?.reviews.map((review) => ({
        name: review.userName ?? '用户',
        company: review.userCompany ?? '',
        days: review.daysUsed ?? 0,
        rating: review.rating,
        content: review.content ?? '',
        time: review.createdAt?.slice(0, 10) ?? '',
      })) ?? [],
  };
}

export async function fetchDiscoverHome() {
  const data = await request<DiscoverHomeResponse>({ path: '/api/v1/discover/home', auth: false });
  return {
    banners: data.banners,
    categories: data.categories,
    topDevelopers: data.topDevelopers,
    featuredList: data.featuredAgents.map((agent) => toLegacyAgent(agent)),
    solutions: data.solutions,
  };
}

export async function fetchAgents(query: {
  category?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
  certOnly?: boolean;
}) {
  const sortMap: Record<string, string> = {
    综合推荐: 'recommend',
    好评优先: 'rating',
    价格最低: 'price_asc',
    价格最高: 'price_desc',
  };

  const data = await request<AgentListResponse>({
    path: '/api/v1/agents',
    auth: false,
    query: {
      category: query.category,
      sort: query.sort ? sortMap[query.sort] : undefined,
      page: query.page ?? 1,
      page_size: query.pageSize ?? 20,
    },
  });

  let items = data.items.map((agent) => toLegacyAgent(agent));
  if (query.certOnly) items = items.filter((item) => item.cert);
  return { ...data, items };
}

export async function fetchAgentDetail(id: string) {
  const detail = await request<ApiAgentDetail>({ path: `/api/v1/agents/${id}`, auth: false });
  return toLegacyAgent(detail.agent, detail);
}

export function fetchAgentReviews(id: string, query?: { page?: number; pageSize?: number }) {
  return request<{
    items: Array<{
      id: string;
      rating: number;
      content: string | null;
      daysUsed: number | null;
      createdAt: string;
      userName: string | null;
      userCompany: string | null;
    }>;
    total: number;
    page: number;
    page_size: number;
  }>({
    path: `/api/v1/agents/${id}/reviews`,
    auth: false,
    query: {
      page: query?.page,
      page_size: query?.pageSize,
    },
  });
}
