type MiniProgramEnv = 'develop' | 'trial' | 'release';

const BACKEND_BASE_URL = 'http://1.14.106.240:9091';

const API_BASE_URL_BY_ENV: Record<MiniProgramEnv, string> = {
  develop: BACKEND_BASE_URL,
  trial: BACKEND_BASE_URL,
  release: BACKEND_BASE_URL,
};

function currentEnv(): MiniProgramEnv {
  try {
    const envVersion = wx.getAccountInfoSync().miniProgram.envVersion;
    if (envVersion === 'trial' || envVersion === 'release') return envVersion;
  } catch {
    // Fall through to local development.
  }
  return 'develop';
}

export function getRuntimeConfig() {
  const env = currentEnv();
  return {
    env,
    brandName: '千里职聘 AI',
    baseUrl: API_BASE_URL_BY_ENV[env],
  };
}
