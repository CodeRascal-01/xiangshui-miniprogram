// pages/coupon/coupon.js
Page({
  data: {
    activeTab: 0,
    tabs: ['可使用', '已过期'],
    availableCount: 0,
    expiredCount: 0,
    filteredCoupons: [],
    coupons: [
      {
        id: 1,
        amount: 50,
        condition: '满500可用',
        desc: '全场香水通用',
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        status: 'available'
      },
      {
        id: 2,
        amount: 30,
        condition: '满300可用',
        desc: '仅限香氛系列',
        startDate: '2026-03-01',
        endDate: '2026-09-30',
        status: 'available'
      },
      {
        id: 3,
        amount: 100,
        condition: '满800可用',
        desc: '全场香水通用',
        startDate: '2026-05-01',
        endDate: '2026-11-30',
        status: 'available'
      },
      {
        id: 4,
        amount: 20,
        condition: '满200可用',
        desc: '新人专享券',
        startDate: '2025-06-01',
        endDate: '2025-12-31',
        status: 'expired'
      },
      {
        id: 5,
        amount: 80,
        condition: '满600可用',
        desc: '会员专属券',
        startDate: '2025-01-01',
        endDate: '2025-06-30',
        status: 'expired'
      }
    ]
  },

  onShow() {
    this.filterCoupons();
  },

  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ activeTab: index });
    this.filterCoupons();
  },

  filterCoupons() {
    const status = this.data.activeTab === 0 ? 'available' : 'expired';
    const filtered = this.data.coupons.filter(item => item.status === status);
    const availableCount = this.data.coupons.filter(c => c.status === 'available').length;
    const expiredCount = this.data.coupons.filter(c => c.status === 'expired').length;
    this.setData({ filteredCoupons: filtered, availableCount, expiredCount });
  },

  useCoupon(e) {
    const coupon = e.currentTarget.dataset.coupon;
    wx.showToast({
      title: '去使用：满' + coupon.condition.replace('满', '').replace('可用', '') + '减' + coupon.amount,
      icon: 'none',
      duration: 2000
    });
  }
});
