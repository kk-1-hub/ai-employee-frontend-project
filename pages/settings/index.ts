// @ts-nocheck
import { settingsSections } from "../../data/mock";

function buildSwitchValues() {
  const values = {};
  settingsSections.forEach((section) => {
    section.items.forEach((item) => {
      if (item.type === "switch") {
        values[item.key] = item.value;
      }
    });
  });
  return values;
}

Page({
  data: {
    sections: settingsSections,
    switchValues: buildSwitchValues()
  },

  handleSwitchChange(event) {
    const { key } = event.currentTarget.dataset;
    const value = event.detail.value;
    this.setData({
      [`switchValues.${key}`]: value
    });
  },

  handleItemTap(event) {
    const { sectionIndex, itemIndex } = event.currentTarget.dataset;
    const item = this.data.sections[sectionIndex].items[itemIndex];

    if (item.type === "action") {
      wx.showModal({
        title: "清除缓存",
        content: "确认清除本地缓存吗？",
        success: (result) => {
          if (result.confirm) {
            wx.showToast({
              title: "缓存已清除",
              icon: "success"
            });
          }
        }
      });
      return;
    }

    if (item.key === "phoneCall") {
      wx.makePhoneCall({
        phoneNumber: "4008888888"
      });
      return;
    }

    if (item.type !== "switch") {
      wx.showToast({
        title: "演示页面未接入",
        icon: "none"
      });
    }
  },

  logout() {
    wx.showModal({
      title: "退出登录",
      content: "确认退出当前账号吗？",
      success: (result) => {
        if (result.confirm) {
          wx.showToast({
            title: "已退出登录",
            icon: "success"
          });
        }
      }
    });
  }
});
