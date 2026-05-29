// pages/video/video.js
Page({
  data: {
    danmuText: '',
    showCover: true,
    currentVideo: {
      src: 'http://localhost:3000/CHANEL N°5 经典香水评测.mp4',
      poster: 'http://localhost:3000/CHANEL N°5 经典香水评测.jpg'
    },
    videoList: [
      {
        id: 1,
        title: 'CHANEL N°5 经典香水评测',
        desc: '百年经典的魅力，深入了解N°5的故事',
        src: 'http://localhost:3000/CHANEL N°5 经典香水评测.mp4',
        poster: 'http://localhost:3000/CHANEL N°5 经典香水评测.jpg',
        duration: '05:32',
        views: '12.5万',
        likes: '8600'
      },
      {
        id: 2,
        title: '2024年度最受欢迎香水TOP10',
        desc: '盘点今年最火的十款香水',
        src: 'http://localhost:3000/全球香水十大品牌.mp4',
        poster: 'http://localhost:3000/全球十大香水品牌.jpg',
        duration: '08:15',
        views: '28.3万',
        likes: '1.5万'
      },
      {
        id: 3,
        title: '如何选择适合自己的香水',
        desc: '从香调到场合，全面指南',
        src: 'http://localhost:3000/如何挑选适合自己的香水.mp4',
        poster: 'http://localhost:3000/如何找到适合自己的香水.jpg',
        duration: '06:48',
        views: '9.8万',
        likes: '6200'
      },
      {
        id: 4,
        title: '小众香水推荐 | 独特不撞香',
        desc: '这些小众香水让你与众不同',
        src: 'http://localhost:3000/四象本命香.mp4',
        poster: 'http://localhost:3000/四象本命香.jpg',
        duration: '07:20',
        views: '15.6万',
        likes: '9800'
      }
    ]
  },

  videoContext: null,

  onLoad() {
    this.videoContext = wx.createVideoContext('myVideo')
  },

  // 弹幕输入
  onDanmuInput(e) {
    this.setData({ danmuText: e.detail.value })
  },

  // 发送弹幕
  sendDanmu() {
    if (!this.data.danmuText.trim()) {
      wx.showToast({ title: '请输入弹幕内容', icon: 'none' })
      return
    }
    this.videoContext.sendDanmu({
      text: this.data.danmuText,
      color: '#d4a574'
    })
    this.setData({ danmuText: '' })
    wx.showToast({ title: '弹幕已发送', icon: 'success' })
  },

  // 视频时间更新
  onTimeUpdate(e) {
    // 可用于记录播放进度
  },

  // 点击封面播放
  onCoverTap() {
    this.videoContext.play()
  },

  // 视频开始播放时隐藏封面
  onVideoPlay() {
    this.setData({ showCover: false })
  },

  // 视频播放结束
  onVideoEnded() {
    this.setData({ showCover: true })
    wx.showToast({ title: '视频播放结束', icon: 'none' })
  },

  // 播放视频
  playVideo(e) {
    const index = e.currentTarget.dataset.index
    const video = this.data.videoList[index]
    this.setData({
      showCover: true,
      currentVideo: {
        src: video.src,
        poster: video.poster
      }
    })
    wx.pageScrollTo({ scrollTop: 0, duration: 300 })
  }
})
