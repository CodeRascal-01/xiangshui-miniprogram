// pages/order/order.js
Page({
  data: {
    tabs: ['全部', '待付款', '待发货', '待收货', '待评价'],
    currentTab: 0,
    orders: [],
    filteredOrders: []
  },

  onLoad() {
    this.initOrders();
  },

  initOrders() {
    const orders = [
      {
        id: 'PF20260528001',
        status: 0,
        statusText: '待付款',
        createTime: '2026-05-28 10:30:00',
        items: [
          { name: 'CHANEL N°5', image: '/images/CHANEL N°5 经典香水.jpg', price: 1280, spec: '100ml', quantity: 1 }
        ],
        totalAmount: 1280
      },
      {
        id: 'PF20260527002',
        status: 1,
        statusText: '待发货',
        createTime: '2026-05-27 14:20:00',
        items: [
          { name: 'YSL黑鸦片', image: '/images/YSL 黑鸦片.jpg', price: 780, spec: '50ml', quantity: 1 },
          { name: 'DIOR迪奥小姐', image: '/images/DIOR 迪奥小姐.jpg', price: 650, spec: '50ml', quantity: 1 }
        ],
        totalAmount: 1430
      },
      {
        id: 'PF20260526003',
        status: 2,
        statusText: '待收货',
        createTime: '2026-05-26 09:15:00',
        items: [
          { name: 'GUCCI罪爱', image: '/images/GUCCI 罪爱.jpg', price: 580, spec: '75ml', quantity: 2 }
        ],
        totalAmount: 1160
      },
      {
        id: 'PF20260525004',
        status: 3,
        statusText: '待评价',
        createTime: '2026-05-25 16:45:00',
        items: [
          { name: '祖玛珑蓝风铃', image: '/images/祖玛珑蓝风铃.jpg', price: 480, spec: '30ml', quantity: 1 },
          { name: '爱马仕大地', image: '/images/爱马仕大地.jpg', price: 520, spec: '50ml', quantity: 1 }
        ],
        totalAmount: 1000
      },
      {
        id: 'PF20260524005',
        status: 0,
        statusText: '待付款',
        createTime: '2026-05-24 11:00:00',
        items: [
          { name: 'DIOR迪奥小姐', image: '/images/DIOR 迪奥小姐.jpg', price: 650, spec: '100ml', quantity: 1 }
        ],
        totalAmount: 650
      }
    ];
    this.setData({ orders, filteredOrders: orders });
  },

  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ currentTab: index });
    const { orders } = this.data;
    if (index === 0) {
      this.setData({ filteredOrders: orders });
    } else {
      this.setData({ filteredOrders: orders.filter(o => o.status === index - 1) });
    }
  },

  handlePay(e) {
    wx.showToast({ title: '正在跳转支付...', icon: 'loading', duration: 1500 });
  },

  handleConfirmReceive(e) {
    wx.showToast({ title: '已确认收货', icon: 'success', duration: 1500 });
  },

  handleReview(e) {
    wx.showToast({ title: '跳转评价页面', icon: 'none', duration: 1500 });
  },

  handleCancel(e) {
    wx.showModal({
      title: '提示',
      content: '确定要取消该订单吗？',
      confirmColor: '#d4a574',
      success(res) {
        if (res.confirm) {
          wx.showToast({ title: '订单已取消', icon: 'success', duration: 1500 });
        }
      }
    });
  }
});
