// pages/login/login.js
const app = getApp()

Page({
  data: {
    username: '',
    password: ''
  },

  // 用户名输入
  onUsernameInput(e) {
    this.setData({ username: e.detail.value })
  },

  // 密码输入
  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
  },

  // 账号密码登录
  login() {
    const { username, password } = this.data
    if (!username.trim()) {
      wx.showToast({ title: '请输入用户名', icon: 'none' })
      return
    }
    if (!password.trim()) {
      wx.showToast({ title: '请输入密码', icon: 'none' })
      return
    }

    // 模拟登录（实际项目中应调用后端接口）
    const userInfo = {
      nickName: username,
      avatarUrl: '/images/default-avatar.jpg',
      signature: '这个人很懒，什么都没留下~'
    }

    // 缓存用户信息
    wx.setStorageSync('userInfo', userInfo)
    app.globalData.userInfo = userInfo
    app.globalData.isLoggedIn = true

    wx.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      wx.switchTab({ url: '/pages/profile/profile' })
    }, 1500)
  },

  // 微信一键登录
  wechatLogin(e) {
    if (e.detail.userInfo) {
      const userInfo = {
        nickName: e.detail.userInfo.nickName,
        avatarUrl: e.detail.userInfo.avatarUrl,
        signature: '这个人很懒，什么都没留下~'
      }

      // 缓存用户信息
      wx.setStorageSync('userInfo', userInfo)
      app.globalData.userInfo = userInfo
      app.globalData.isLoggedIn = true

      wx.showToast({ title: '登录成功', icon: 'success' })
      setTimeout(() => {
        wx.switchTab({ url: '/pages/profile/profile' })
      }, 1500)
    } else {
      wx.showToast({ title: '登录已取消', icon: 'none' })
    }
  }
})
