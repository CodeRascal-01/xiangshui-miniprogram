// pages/member/member.js
Page({
  data: {
    userInfo: {
      avatar: '/images/default-avatar.jpg',
      nickname: '香水爱好者',
      level: '黄金会员',
      points: 2680
    },
    growthValue: {
      current: 680,
      total: 1000,
      percent: 68,
      nextLevel: '铂金会员'
    },
    benefits: [
      {
        icon: '🏷️',
        title: '专享折扣',
        desc: '全场商品享受9折优惠'
      },
      {
        icon: '✨',
        title: '积分双倍',
        desc: '购物积分翻倍累积'
      },
      {
        icon: '🚀',
        title: '优先发货',
        desc: '订单优先处理与发货'
      },
      {
        icon: '🎁',
        title: '生日礼券',
        desc: '生日月赠送专属优惠券'
      },
      {
        icon: '💬',
        title: '专属客服',
        desc: '一对一VIP客服服务'
      }
    ],
    exchangeItems: [
      {
        name: '满100减10优惠券',
        points: 200,
        image: '/images/banner1.jpg'
      },
      {
        name: '香水小样礼盒',
        points: 500,
        image: '/images/banner2.jpg'
      },
      {
        name: '限量版香氛蜡烛',
        points: 800,
        image: '/images/banner3.jpg'
      }
    ]
  },

  onPointsTap() {
    wx.showToast({
      title: '积分商城',
      icon: 'none',
      duration: 1500
    })
  },

  onExchangeTap(e) {
    const name = e.currentTarget.dataset.name
    wx.showToast({
      title: `兑换${name}`,
      icon: 'none',
      duration: 1500
    })
  },

  onBenefitTap(e) {
    const title = e.currentTarget.dataset.title
    wx.showToast({
      title: title,
      icon: 'none',
      duration: 1500
    })
  }
})
