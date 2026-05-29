// pages/points/points.js
Page({
  data: {
    totalPoints: 680,
    records: [
      {
        id: 1,
        date: '2026-05-28',
        desc: '每日签到',
        points: 10,
        type: 'sign'
      },
      {
        id: 2,
        date: '2026-05-27',
        desc: '购买 CHANEL N°5 香水',
        points: 120,
        type: 'earn'
      },
      {
        id: 3,
        date: '2026-05-25',
        desc: '兑换 50元优惠券',
        points: -200,
        type: 'exchange'
      },
      {
        id: 4,
        date: '2026-05-24',
        desc: '每日签到',
        points: 10,
        type: 'sign'
      },
      {
        id: 5,
        date: '2026-05-22',
        desc: '购买 DIOR 迪奥小姐',
        points: 85,
        type: 'earn'
      },
      {
        id: 6,
        date: '2026-05-20',
        desc: '评价商品奖励',
        points: 20,
        type: 'earn'
      },
      {
        id: 7,
        date: '2026-05-18',
        desc: '兑换 精美香囊',
        points: -150,
        type: 'exchange'
      },
      {
        id: 8,
        date: '2026-05-15',
        desc: '购买 YSL 黑鸦片',
        points: 95,
        type: 'earn'
      }
    ]
  },

  signIn() {
    const currentPoints = this.data.totalPoints;
    const newPoints = currentPoints + 10;
    const today = this.formatDate(new Date());
    const newRecord = {
      id: Date.now(),
      date: today,
      desc: '每日签到',
      points: 10,
      type: 'sign'
    };
    this.setData({
      totalPoints: newPoints,
      records: [newRecord, ...this.data.records]
    });
    wx.showToast({
      title: '签到成功+10积分',
      icon: 'none',
      duration: 2000
    });
  },

  formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }
});
