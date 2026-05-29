// pages/privacy/privacy.js
Page({
  data: {
    permissions: [
      { key: 'location', name: '位置信息', desc: '用于查找附近门店', enabled: true },
      { key: 'album', name: '相册访问', desc: '用于上传头像和图片', enabled: true },
      { key: 'notification', name: '消息通知', desc: '接收订单和活动通知', enabled: true },
      { key: 'userInfo', name: '用户信息', desc: '用于登录和个人信息展示', enabled: true }
    ]
  },

  onLoad() {
    this.loadSettings()
  },

  onShow() {
    this.loadSettings()
  },

  // 从本地缓存加载设置
  loadSettings() {
    const saved = wx.getStorageSync('privacySettings')
    if (saved) {
      const permissions = this.data.permissions.map(item => ({
        ...item,
        enabled: saved[item.key] !== undefined ? saved[item.key] : item.enabled
      }))
      this.setData({ permissions })
    }
  },

  // 切换权限开关
  onToggle(e) {
    const { index } = e.currentTarget.dataset
    const key = this.data.permissions[index].key
    const enabled = !this.data.permissions[index].enabled

    const fieldName = `permissions[${index}].enabled`
    this.setData({ [fieldName]: enabled })

    // 保存到本地缓存
    const saved = wx.getStorageSync('privacySettings') || {}
    saved[key] = enabled
    wx.setStorageSync('privacySettings', saved)

    wx.showToast({
      title: enabled ? '已开启' : '已关闭',
      icon: 'none'
    })
  },

  // 隐私政策链接
  goPrivacyPolicy() {
    wx.showToast({
      title: '隐私政策页面',
      icon: 'none'
    })
  }
})
