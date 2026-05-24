export function getBaseUrl(): string {
  const app = getApp<IAppOption>();
  return app.globalData.baseUrl;
}
