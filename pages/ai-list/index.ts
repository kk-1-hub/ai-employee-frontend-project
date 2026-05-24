// @ts-nocheck
import { fetchAgents } from "../../api/agents";

const sortOptions = ["综合推荐", "好评优先", "价格最低", "价格最高"];
const categories = ["全部"];

Page({
  data: {
    categories,
    sortOptions,
    selectedCategory: "全部",
    selectedSort: "综合推荐",
    certOnly: false,
    displayList: []
  },

  onLoad() {
    this.applyFilters();
  },

  selectCategory(event) {
    const { value } = event.currentTarget.dataset;
    this.setData(
      {
        selectedCategory: value
      },
      () => this.applyFilters()
    );
  },

  selectSort(event) {
    const { value } = event.currentTarget.dataset;
    this.setData(
      {
        selectedSort: value
      },
      () => this.applyFilters()
    );
  },

  toggleCert(event) {
    this.setData(
      {
        certOnly: event.detail.value
      },
      () => this.applyFilters()
    );
  },

  async applyFilters() {
    const { selectedCategory, selectedSort, certOnly } = this.data;
    try {
      const remote = await fetchAgents({
        category: selectedCategory === "全部" ? undefined : selectedCategory,
        sort: selectedSort,
        certOnly
      });
      this.setData({
        displayList: remote.items
      });
    } catch (_err) {
      this.setData({
        displayList: []
      });
      wx.showToast({
        title: "加载失败",
        icon: "none"
      });
    }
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
