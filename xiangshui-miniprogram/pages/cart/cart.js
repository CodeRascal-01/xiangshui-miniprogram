// pages/cart/cart.js
Page({
  data: {
    cartList: [],
    allSelected: false,
    totalPrice: 0,
    totalCount: 0
  },

  onLoad() {
    this.initCart();
  },

  onShow() {
    this.calculateTotal();
  },

  initCart() {
    const cartList = [
      {
        id: 1,
        name: 'CHANEL N°5',
        image: '/images/CHANEL N°5 经典香水.jpg',
        spec: '100ml EDP',
        price: 1280,
        quantity: 1,
        selected: true
      },
      {
        id: 2,
        name: 'YSL黑鸦片',
        image: '/images/YSL 黑鸦片.jpg',
        spec: '50ml EDP',
        price: 780,
        quantity: 2,
        selected: true
      },
      {
        id: 3,
        name: '祖玛珑蓝风铃',
        image: '/images/祖玛珑蓝风铃.jpg',
        spec: '30ml EDT',
        price: 480,
        quantity: 1,
        selected: false
      },
      {
        id: 4,
        name: '爱马仕大地',
        image: '/images/爱马仕大地.jpg',
        spec: '50ml EDT',
        price: 520,
        quantity: 1,
        selected: true
      }
    ];
    this.setData({ cartList });
    this.calculateTotal();
  },

  // 单选
  toggleSelect(e) {
    const id = e.currentTarget.dataset.id;
    const { cartList } = this.data;
    const item = cartList.find(item => item.id === id);
    if (item) {
      item.selected = !item.selected;
      this.setData({ cartList });
      this.calculateTotal();
    }
  },

  // 全选/取消全选
  toggleSelectAll() {
    const { cartList, allSelected } = this.data;
    const newAllSelected = !allSelected;
    cartList.forEach(item => {
      item.selected = newAllSelected;
    });
    this.setData({
      cartList,
      allSelected: newAllSelected
    });
    this.calculateTotal();
  },

  // 数量增加
  increaseQuantity(e) {
    const id = e.currentTarget.dataset.id;
    const { cartList } = this.data;
    const item = cartList.find(item => item.id === id);
    if (item) {
      item.quantity += 1;
      this.setData({ cartList });
      this.calculateTotal();
    }
  },

  // 数量减少
  decreaseQuantity(e) {
    const id = e.currentTarget.dataset.id;
    const { cartList } = this.data;
    const item = cartList.find(item => item.id === id);
    if (item && item.quantity > 1) {
      item.quantity -= 1;
      this.setData({ cartList });
      this.calculateTotal();
    }
  },

  // 删除商品
  deleteItem(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.cartList.find(item => item.id === id);
    wx.showModal({
      title: '提示',
      content: `确定要删除「${item ? item.name : ''}」吗？`,
      confirmColor: '#d4a574',
      success: (res) => {
        if (res.confirm) {
          const cartList = this.data.cartList.filter(item => item.id !== id);
          this.setData({ cartList });
          this.calculateTotal();
          wx.showToast({
            title: '已删除',
            icon: 'success',
            duration: 1000
          });
        }
      }
    });
  },

  // 计算总价
  calculateTotal() {
    const { cartList } = this.data;
    let totalPrice = 0;
    let totalCount = 0;
    let allSelected = true;

    cartList.forEach(item => {
      if (item.selected) {
        totalPrice += item.price * item.quantity;
        totalCount += item.quantity;
      }
      if (!item.selected) {
        allSelected = false;
      }
    });

    // 如果购物车为空，全选状态为false
    if (cartList.length === 0) {
      allSelected = false;
    }

    this.setData({
      totalPrice: totalPrice.toFixed(2),
      totalCount,
      allSelected
    });
  },

  // 结算
  handleCheckout() {
    const { totalCount, totalPrice } = this.data;
    if (totalCount === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'none',
        duration: 1500
      });
      return;
    }
    wx.showToast({
      title: `共${totalCount}件，合计¥${totalPrice}`,
      icon: 'none',
      duration: 2000
    });
  }
});
