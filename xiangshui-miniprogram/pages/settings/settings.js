// pages/settings/settings.js
Page({
  data: {
    notifyEnabled: true,
    cacheSize: '2.3MB'
  },

  // 账号与安全
  onAccountSecurity() {
    wx.showToast({
      title: '账号与安全',
      icon: 'none'
    });
  },

  // 消息通知开关
  onNotifyChange(e) {
    this.setData({
      notifyEnabled: e.detail.value
    });
    wx.showToast({
      title: e.detail.value ? '已开启通知' : '已关闭通知',
      icon: 'none'
    });
  },

  // 清除缓存
  onClearCache() {
    wx.showModal({
      title: '提示',
      content: '确定要清除缓存吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ cacheSize: '0KB' });
          wx.showToast({
            title: '缓存已清除',
            icon: 'success'
          });
        }
      }
    });
  },

  // 检查更新
  onCheckUpdate() {
    wx.showToast({
      title: '已是最新版本',
      icon: 'none'
    });
  },

  // 关于我们
  onAbout() {
    wx.navigateTo({
      url: '/pages/about/about'
    });
  },

  // 退出登录
  onLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      confirmColor: '#e54d42',
      success: (res) => {
        if (res.confirm) {
          try {
            wx.clearStorageSync();
          } catch (e) {
            console.error('清除存储失败', e);
          }
          wx.reLaunch({
            url: '/pages/login/login'
          });
        }
      }
    });
  }
});
