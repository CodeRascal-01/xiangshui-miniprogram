// pages/index/index.js
const app = getApp()
Page({
  data: {
    searchValue: '',
    isPlaying: false,
    hotProducts: [
      { id: 1, name: 'CHANEL N°5 经典香水', price: '890', image: '/images/CHANEL N°5 经典香水.jpg' },
      { id: 2, name: 'DIOR 迪奥小姐', price: '760', image: '/images/DIOR 迪奥小姐.jpg' },
      { id: 3, name: 'YSL 黑鸦片', price: '680', image: '/images/YSL 黑鸦片.jpg' },
      { id: 4, name: 'GUCCI 罪爱', price: '720', image: '/images/GUCCI 罪爱.jpg' }
    ],
    newProducts: [
      { id: 5, name: '祖玛珑蓝风铃', desc: '清新花香调', price: '580', image: '/images/祖玛珑蓝风铃.jpg' },
      { id: 6, name: '爱马仕大地', desc: '木质香调', price: '650', image: '/images/爱马仕大地.jpg' },
      { id: 7, name: 'Tom Ford乌木沉香', desc: '东方木质调', price: '1280', image: '/images/Tom Ford 乌木沉香.jpg' },
      { id: 8, name: 'Acqua di Parma', desc: '柑橘调', price: '520', image: '/images/Acqua di Parma.jpg' }
    ]
  },

  bgMusic: null,

  onLoad() {
    this.bgMusic = wx.createInnerAudioContext()
    this.bgMusic.src = '/assets/video/Night Dance by 9Gmusic-完整版.mp3'
    this.bgMusic.loop = true
    this.bgMusic.autoplay = false
    this.bgMusic.onPlay(() => {
      this.setData({ isPlaying: true })
    })
    this.bgMusic.onPause(() => {
      this.setData({ isPlaying: false })
    })
    this.bgMusic.onStop(() => {
      this.setData({ isPlaying: false })
    })
    this.bgMusic.onError((res) => {
      console.log('音乐播放错误', res)
      wx.showToast({ title: '背景音乐加载失败', icon: 'none' })
    })
  },

  onUnload() {
    if (this.bgMusic) {
      this.bgMusic.stop()
      this.bgMusic.destroy()
    }
  },

  onHide() {
    if (this.bgMusic && this.data.isPlaying) {
      this.bgMusic.pause()
    }
  },

  onShow() {
    if (this.bgMusic && this.data.isPlaying) {
      this.bgMusic.play()
    }
  },

  // 切换音乐播放/暂停
  toggleMusic() {
    if (this.data.isPlaying) {
      this.bgMusic.pause()
    } else {
      this.bgMusic.play()
    }
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({ searchValue: e.detail.value })
  },

  // 搜索确认
  onSearch() {
    wx.showToast({
      title: '搜索: ' + this.data.searchValue,
      icon: 'none'
    })
  },

  // 跳转分类页
  goCategory() {
    wx.switchTab({ url: '/pages/category/category' })
  },

  // 跳转商品详情
  goDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: '商品ID: ' + id,
      icon: 'none'
    })
  }
})
