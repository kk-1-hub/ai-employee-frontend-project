// @ts-nocheck
import { getMeQuiet, loginWithWechat, logout } from "../../api/auth";
import { myMenuItems, myProfile } from "../../data/mock";

const visibleMenuItems = myMenuItems.filter((item) => item.tabPath !== "/pages/developer-center/index");

function createDefaultProfile() {
  return {
    ...myProfile,
    avatarText: myProfile.name.slice(0, 1)
  };
}

function buildProfile(me) {
  const nickname = me.account.nickname || "微信用户";
  return {
    ...myProfile,
    name: nickname,
    company: me.userProfile?.companyName || "已登录微信开发态账号",
    badge:
      me.role === "both"
        ? "企业 / 开发者"
        : me.role === "developer"
          ? "开发者"
          : "企业用户",
    avatarText: nickname.slice(0, 1)
  };
}

Page({
  data: {
    profile: createDefaultProfile(),
    menuItems: visibleMenuItems,
    loading: false,
    loggedIn: false,
    me: null,
    loginSummary: {
      title: "未登录",
      lines: ["当前还没有本地登录态", "点击下方按钮后会走微信开发态登录"]
    }
  },

  onLoad() {
    this.loadLoginState();
  },

  onShow() {
    this.loadLoginState();
  },

  async loadLoginState() {
    const token = wx.getStorageSync("accessToken");
    if (!token) {
      this.setData({
        loading: false,
        loggedIn: false,
        me: null,
        profile: createDefaultProfile(),
        loginSummary: {
          title: "未登录",
          lines: ["当前还没有本地登录态", "点击下方按钮后会走微信开发态登录"]
        }
      });
      return;
    }

    this.setData({ loading: true });

    try {
      const me = await getMeQuiet();
      this.setData({
        loading: false,
        loggedIn: true,
        me,
        profile: buildProfile(me),
        loginSummary: {
          title: "已登录",
          lines: [
            `账号ID：${me.account.id}`,
            `OpenID：${me.account.openId}`,
            `角色：${me.role}`
          ]
        }
      });
    } catch (_err) {
      wx.removeStorageSync("accessToken");
      wx.removeStorageSync("refreshToken");
      this.setData({
        loading: false,
        loggedIn: false,
        me: null,
        profile: createDefaultProfile(),
        loginSummary: {
          title: "登录态失效",
          lines: ["本地 token 已失效或后端不可用", "点击下方按钮可重新登录"]
        }
      });
    }
  },

  async handleLoginTap() {
    this.setData({ loading: true });
    try {
      await loginWithWechat();
      await this.loadLoginState();
      wx.showToast({
        title: "登录成功",
        icon: "success"
      });
    } catch (_err) {
      this.setData({ loading: false });
      wx.showToast({
        title: "登录失败",
        icon: "none"
      });
    }
  },

  async handleLogoutTap() {
    try {
      await logout();
    } catch (_err) {
      // Ignore API logout failures and still clear local session.
    }

    wx.removeStorageSync("accessToken");
    wx.removeStorageSync("refreshToken");
    await this.loadLoginState();
    wx.showToast({
      title: "已退出登录",
      icon: "success"
    });
  },

  handleMenuTap(event) {
    const { index } = event.currentTarget.dataset;
    const item = this.data.menuItems[index];

    if (item.tabPath) {
      wx.switchTab({
        url: item.tabPath
      });
      return;
    }

    if (item.path) {
      wx.navigateTo({
        url: item.path
      });
      return;
    }

    wx.showToast({
      title: "该功能为演示入口",
      icon: "none"
    });
  }
});
