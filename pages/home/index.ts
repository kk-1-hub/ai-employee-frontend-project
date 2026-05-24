// @ts-nocheck
import { fetchDiscoverHome } from "../../api/agents";

Page({
  data: {
    banners: [],
    categories: [],
    topDevelopers: [],
    featuredList: [],
    solutions: []
  },

  async onLoad() {
    try {
      const data = await fetchDiscoverHome();
      this.setData({
        banners: data.banners,
        categories: data.categories,
        topDevelopers: data.topDevelopers,
        featuredList: data.featuredList,
        solutions: data.solutions
      });
    } catch (_err) {
      wx.showToast({
        title: "加载失败",
        icon: "none"
      });
    }
  },

  goToList() {
    wx.switchTab({
      url: "/pages/ai-list/index"
    });
  },

  openDetail(event) {
    const { id } = event.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/ai-detail/index?id=${id}`
    });
  },

  openInterview(event) {
    const { id } = event.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/interview/index?id=${id}`
    });
  }
});
