import { getRuntimeConfig } from './config/env';

const runtimeConfig = getRuntimeConfig();

App<IAppOption>({
  globalData: {
    brandName: runtimeConfig.brandName,
    baseUrl: runtimeConfig.baseUrl,
  },
});
