// @ts-nocheck
import { fetchAgentDetail } from "../../api/agents";
import { getAiById, interviewPreset } from "../../data/mock";
import { getMe, loginWithWechat } from "../../api/auth";
import { ApiError } from "../../api/errors";
import { connectInterviewSocket, createInterviewSession } from "../../api/interview";

function formatNow() {
  const now = new Date();
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  return `${hour}:${minute}`;
}

async function ensureLogin() {
  if (!wx.getStorageSync("accessToken")) {
    await loginWithWechat();
    return;
  }

  try {
    await getMe();
  } catch (err) {
    if (isUnauthorizedError(err)) {
      clearStoredLogin();
      await loginWithWechat();
      return;
    }
    throw err;
  }
}

function clearStoredLogin() {
  wx.removeStorageSync("accessToken");
  wx.removeStorageSync("refreshToken");
}

function isUnauthorizedError(err) {
  return err instanceof ApiError || err?.status === 401;
}

async function ensureInterviewSession(agentId) {
  await ensureLogin();

  try {
    return await createInterviewSession(agentId);
  } catch (err) {
    if (isUnauthorizedError(err)) {
      clearStoredLogin();
      await loginWithWechat();
      return await createInterviewSession(agentId);
    }
    throw err;
  }
}

Page({
  data: {
    ai: null,
    agentId: "",
    messages: [],
    quickPrompts: interviewPreset.quickPrompts,
    inputValue: "",
    showAbility: false,
    scrollIntoView: "",
    sessionId: "",
    wsReady: false,
    streamingAiMessageId: "",
    connecting: true,
    awaitingAiResponse: false,
    isAiTyping: false
  },

  async onLoad(options) {
    const agentId = options.id;
    let ai = getAiById(agentId);
    try {
      ai = await fetchAgentDetail(agentId);
    } catch {
      // Keep a minimal local fallback for the interview header only.
    }
    const messages = interviewPreset.messages.slice();

    this.setData({
      ai,
      agentId,
      messages,
      scrollIntoView: messages[messages.length - 1].id
    });

    wx.setNavigationBarTitle({
      title: `${ai.name} 面试`
    });

    const connected = await this.connectRemoteSession();
    if (!connected) {
      wx.showToast({
        title: "在线面试连接失败，请稍后重试",
        icon: "none"
      });
    }
  },

  onUnload() {
    this.clearAiResponseTimer();
    this.unloaded = true;
    this.socket?.close({});
  },

  toggleAbility() {
    this.setData({
      showAbility: !this.data.showAbility
    });
  },

  handleInput(event) {
    this.setData({
      inputValue: event.detail.value
    });
  },

  usePrompt(event) {
    const { value } = event.currentTarget.dataset;
    this.sendMessage(value);
  },

  async sendByButton() {
    await this.sendMessage(this.data.inputValue);
  },

  async connectRemoteSession(options = {}) {
    const agentId = this.data.agentId;
    if (!agentId) {
      return false;
    }

    const forceLogin = Boolean(options.forceLogin);
    if (forceLogin) {
      clearStoredLogin();
    }

    const seq = (this.socketSeq || 0) + 1;
    this.socketSeq = seq;
    this.setData({ connecting: true, wsReady: false });

    try {
      this.socket?.close({});
    } catch {
      // Ignore close errors from stale sockets.
    }

    try {
      const session = await ensureInterviewSession(agentId);
      const socket = connectInterviewSocket(session.wsUrl, {
        onChunk: (delta) => {
          if (this.socketSeq !== seq) return;
          this.startAiResponseTimer();
          this.appendRemoteChunk(delta);
        },
        onDone: () => {
          if (this.socketSeq !== seq) return;
          this.clearAiResponseTimer();
          this.finishRemoteStream();
        },
        onError: (code, message) => {
          if (this.socketSeq !== seq) return;
          this.clearAiResponseTimer();
          this.finishRemoteStream();
          if (code === "AUTH_TOKEN_INVALID" || code === "AUTH_REQUIRED") {
            clearStoredLogin();
          }
          this.appendSystemNotice(`小龙虾暂时没有回复：${message}`);
        }
      });

      return await new Promise((resolve) => {
        const timer = setTimeout(() => {
          if (this.socketSeq !== seq) {
            resolve(false);
            return;
          }
          this.setData({ wsReady: false, connecting: false });
          resolve(false);
        }, 8000);

        socket.onOpen(() => {
          if (this.socketSeq !== seq || this.unloaded) {
            socket.close({});
            clearTimeout(timer);
            resolve(false);
            return;
          }
          this.socket = socket;
          this.setData({ sessionId: session.sessionId, wsReady: true, connecting: false });
          clearTimeout(timer);
          resolve(true);
        });

        socket.onClose(() => {
          if (this.socketSeq !== seq) return;
          this.clearAiResponseTimer();
          this.finishRemoteStream();
          this.setData({ wsReady: false, connecting: false });
        });

        socket.onError(() => {
          if (this.socketSeq !== seq) return;
          this.clearAiResponseTimer();
          this.finishRemoteStream();
          this.setData({ wsReady: false, connecting: false });
          clearTimeout(timer);
          resolve(false);
        });
      });
    } catch (_err) {
      this.setData({ wsReady: false, connecting: false });
      return false;
    }
  },

  async ensureRemoteReady() {
    if (this.data.wsReady && this.socket) {
      return true;
    }

    if (await this.connectRemoteSession()) {
      return true;
    }

    return await this.connectRemoteSession({ forceLogin: true });
  },

  waitForSocketReady(timeoutMs = 6000) {
    if (this.data.wsReady && this.socket) {
      return Promise.resolve(true);
    }

    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (this.data.wsReady && this.socket) {
          clearInterval(timer);
          resolve(true);
          return;
        }

        if (Date.now() - start >= timeoutMs) {
          clearInterval(timer);
          resolve(false);
        }
      }, 120);
    });
  },

  sendSocketMessage(content) {
    if (!this.socket) {
      return Promise.resolve(false);
    }

    return new Promise((resolve) => {
      this.socket.send({
        data: JSON.stringify({ type: "user_message", content }),
        success: () => resolve(true),
        fail: () => resolve(false)
      });
    });
  },

  async sendMessage(rawContent) {
    const content = String(rawContent || "").trim();
    const { messages } = this.data;

    if (!content) {
      return;
    }

    if (this.isRemoteReplyActive()) {
      wx.showToast({
        title: "小龙虾还在回复中，请稍等",
        icon: "none"
      });
      return;
    }

    const time = formatNow();
    const ready = this.data.wsReady && this.socket ? true : await this.ensureRemoteReady();

    if (!ready || !this.socket) {
      wx.showToast({
        title: this.data.connecting ? "正在连接小龙虾，请稍后再发" : "在线连接不可用，请重试",
        icon: "none"
      });
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      type: "user",
      content,
      time
    };

    const nextMessages = messages.concat([userMessage]);
    this.setData({
      messages: nextMessages,
      inputValue: "",
      scrollIntoView: "thinking-bubble",
      streamingAiMessageId: "",
      awaitingAiResponse: true
    });

    this.startAiResponseTimer();
    let sent = await this.sendSocketMessage(content);

    if (!sent) {
      this.setData({ wsReady: false });
      const reconnected = await this.connectRemoteSession({ forceLogin: true });
      if (reconnected) {
        this.startAiResponseTimer();
        sent = await this.sendSocketMessage(content);
      }
    }

    if (!sent) {
      this.clearAiResponseTimer();
      this.finishRemoteStream();
      this.appendSystemNotice("小龙虾连接失败，消息没有发出去，请再试一次。");
    }
  },

  isRemoteReplyActive() {
    return Boolean(this.data.awaitingAiResponse || this.data.streamingAiMessageId);
  },

  finishRemoteStream() {
    this.setData({ awaitingAiResponse: false, streamingAiMessageId: "", isAiTyping: false });
  },

  startAiResponseTimer() {
    this.clearAiResponseTimer();
    this.aiResponseTimer = setTimeout(() => {
      this.finishRemoteStream();
      this.setData({ wsReady: false });
      try {
        this.socket?.close({});
      } catch {
        // Ignore close errors from timeout cleanup.
      }
      this.appendSystemNotice("小龙虾这次响应超时，我已经重置连接，请再发送一次。");
    }, 120000);
  },

  clearAiResponseTimer() {
    if (this.aiResponseTimer) {
      clearTimeout(this.aiResponseTimer);
      this.aiResponseTimer = null;
    }
  },

  appendSystemNotice(content) {
    const message = {
      id: `system-${Date.now()}`,
      type: "system",
      content,
      time: formatNow()
    };
    this.setData({
      messages: this.data.messages.concat([message]),
      scrollIntoView: message.id
    });
  },

  appendRemoteChunk(delta) {
    const { messages, streamingAiMessageId } = this.data;
    const time = formatNow();

    if (!streamingAiMessageId) {
      const aiMessage = {
        id: `ai-${Date.now()}`,
        type: "ai",
        content: delta,
        time,
        token: 0
      };

      this.setData({
        messages: messages.concat([aiMessage]),
        streamingAiMessageId: aiMessage.id,
        awaitingAiResponse: false,
        isAiTyping: true,
        scrollIntoView: aiMessage.id
      });
      return;
    }

    const nextMessages = messages.map((item) =>
      item.id === streamingAiMessageId
        ? {
            ...item,
            content: `${item.content}${delta}`
          }
        : item
    );

    this.setData({
      messages: nextMessages,
      awaitingAiResponse: false,
      isAiTyping: true,
      scrollIntoView: streamingAiMessageId
    });
  }
});
