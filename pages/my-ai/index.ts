// @ts-nocheck
import { myAIFunctions } from "../../data/mock";
import { fetchMySubscriptions, fetchSubscriptionWorkLogs } from "../../api/workspace";

Page({
  data: {
    myAIEmployees: [],
    myAIFunctions,
    showBoard: false,
    selectedAi: null,
    loaded: false
  },

  async onLoad() {
    try {
      const data = await fetchMySubscriptions();
      const myAIEmployees = data.items.map((item) => ({
        id: item.subscriptionId,
        name: item.agent?.name || item.agentId,
        status: item.status === "active" ? "working" : "pending",
        todayReplies: item.today.replies,
        conversionRate: item.today.conversionRate,
        todayToken: item.today.tokens,
        price: 0,
        avatarText: (item.agent?.shortName || item.agent?.name || item.agentId).slice(0, 1)
      }));
      this.setData({
        myAIEmployees,
        loaded: true
      });
    } catch (_err) {
      this.setData({
        myAIEmployees: [],
        loaded: true
      });
      wx.showToast({
        title: "加载失败",
        icon: "none"
      });
    }
  },

  async openBoard(event) {
    const { id } = event.currentTarget.dataset;
    const selectedAi = this.data.myAIEmployees.find((item) => item.id === id);
    try {
      const logs = await fetchSubscriptionWorkLogs(id);
      this.setData({
        selectedAi: {
          ...selectedAi,
          workLogs: logs.items
        },
        showBoard: true
      });
    } catch (_err) {
      this.setData({
        selectedAi,
        showBoard: true
      });
    }
  },

  closeBoard() {
    this.setData({
      showBoard: false
    });
  },

  goToList() {
    wx.switchTab({
      url: "/pages/ai-list/index"
    });
  },

  noop() {}
});
