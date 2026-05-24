// @ts-nocheck
import { fetchAgentDetail } from "../../api/agents";
import { createOrder, createWechatPay } from "../../api/orders";

Page({
  data: {
    ai: null,
    selectedBillingIndex: 0
  },

  async onLoad(options) {
    try {
      const source = await fetchAgentDetail(options.id);
      const ai = {
        ...source,
        developerAvatarText: source.developer.slice(0, 1),
        reviews: source.reviews.map((item) => ({
          ...item,
          avatarText: item.name.slice(0, 1)
        }))
      };
      this.setData({
        ai
      });
      wx.setNavigationBarTitle({
        title: ai.name
      });
    } catch (_err) {
      wx.showToast({
        title: "加载失败",
        icon: "none"
      });
    }
  },

  selectBilling(event) {
    const { index } = event.currentTarget.dataset;
    this.setData({
      selectedBillingIndex: Number(index)
    });
  },

  openInterview() {
    const { ai } = this.data;
    wx.navigateTo({
      url: `/pages/interview/index?id=${ai.id}`
    });
  },

  async hireNow() {
    const { ai, selectedBillingIndex } = this.data;
    const pricing = ai.billingModes[selectedBillingIndex] || ai.billingModes[0];
    try {
      const created = await createOrder({
        agentId: ai.id,
        pricingId: pricing.id,
        period: 1
      });
      await createWechatPay(created.order.id);
      wx.showToast({
        title: "录用订单已创建",
        icon: "success"
      });
    } catch (_err) {
      wx.showToast({
        title: "请先登录后再录用",
        icon: "none"
      });
    }
  }
});
