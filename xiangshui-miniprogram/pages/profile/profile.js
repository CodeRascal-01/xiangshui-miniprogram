// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    isLoggedIn: false,
    userInfo: {
      avatarUrl: '',
      nickName: '',
      signature: ''
    }
  },

  onLoad() {
    this.checkLogin()
  },

  onShow() {
    this.checkLogin()
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo')
    const isLoggedIn = !!userInfo && !!userInfo.nickName
    this.setData({
      isLoggedIn,
      userInfo: userInfo || {}
    })
  },

  changeAvatar() {
    if (!this.data.isLoggedIn) {
      wx.navigateTo({ url: '/pages/login/login' })
      return
    }
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempPath = res.tempFilePaths[0]
        const userInfo = this.data.userInfo
        userInfo.avatarUrl = tempPath
        this.setData({ userInfo })
        wx.setStorageSync('userInfo', userInfo)
        wx.showToast({ title: '头像已更新', icon: 'success' })
      }
    })
  },

  editNickName() {
    if (!this.data.isLoggedIn) {
      wx.navigateTo({ url: '/pages/login/login' })
      return
    }
    wx.showModal({
      title: '修改昵称',
      editable: true,
      placeholderText: '请输入昵称',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm && res.content.trim()) {
          const userInfo = this.data.userInfo
          userInfo.nickName = res.content.trim()
          this.setData({ userInfo })
          wx.setStorageSync('userInfo', userInfo)
          wx.showToast({ title: '昵称已更新', icon: 'success' })
        }
      }
    })
  },

  editSignature() {
    if (!this.data.isLoggedIn) {
      wx.navigateTo({ url: '/pages/login/login' })
      return
    }
    wx.showModal({
      title: '修改个人签名',
      editable: true,
      placeholderText: '请输入个人签名',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          const userInfo = this.data.userInfo
          userInfo.signature = res.content.trim()
          this.setData({ userInfo })
          wx.setStorageSync('userInfo', userInfo)
          wx.showToast({ title: '签名已更新', icon: 'success' })
        }
      }
    })
  },

  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo')
          app.globalData.userInfo = null
          app.globalData.isLoggedIn = false
          this.setData({ isLoggedIn: false, userInfo: {} })
          wx.showToast({ title: '已退出登录', icon: 'success' })
        }
      }
    })
  },

  // 菜单跳转
  goOrder() { this.checkLoginAndGo('/pages/order/order') },
  goCart() { this.checkLoginAndGo('/pages/cart/cart') },
  goFavorite() { this.checkLoginAndGo('/pages/favorite/favorite') },
  goAddress() { this.checkLoginAndGo('/pages/address/address') },
  goCoupon() { this.checkLoginAndGo('/pages/coupon/coupon') },
  goPoints() { this.checkLoginAndGo('/pages/points/points') },
  goBrowseHistory() { this.checkLoginAndGo('/pages/history/history') },
  goMember() { this.checkLoginAndGo('/pages/member/member') },
  goSettings() { this.checkLoginAndGo('/pages/settings/settings') },
  goAbout() { wx.showToast({ title: '关于我们', icon: 'none' }) },
  goFeedback() { this.checkLoginAndGo('/pages/feedback/feedback') },
  goPrivacy() { this.checkLoginAndGo('/pages/privacy/privacy') },
  contactService() {
    wx.showToast({ title: '客服热线: 400-888-8888', icon: 'none' })
  },

  checkLoginAndGo(url) {
    if (!this.data.isLoggedIn) {
      wx.navigateTo({ url: '/pages/login/login' })
      return
    }
    wx.navigateTo({ url })
  }
})
