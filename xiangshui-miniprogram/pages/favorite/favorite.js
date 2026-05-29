// pages/favorite/favorite.js
Page({
  data: {
    favoriteList: [
      {
        id: 1,
        name: 'CHANEL N°5',
        price: 1280,
        image: '/images/CHANEL N°5 经典香水.jpg'
      },
      {
        id: 2,
        name: 'DIOR 迪奥小姐',
        price: 980,
        image: '/images/DIOR 迪奥小姐.jpg'
      },
      {
        id: 3,
        name: 'YSL 黑鸦片',
        price: 890,
        image: '/images/YSL 黑鸦片.jpg'
      },
      {
        id: 4,
        name: 'GUCCI 罪爱',
        price: 760,
        image: '/images/GUCCI 罪爱.jpg'
      },
      {
        id: 5,
        name: '祖玛珑蓝风铃',
        price: 680,
        image: '/images/祖玛珑蓝风铃.jpg'
      },
      {
        id: 6,
        name: 'Tom Ford 乌木沉香',
        price: 1180,
        image: '/images/Tom Ford 乌木沉香.jpg'
      }
    ]
  },

  onLoad() {
    // 页面加载
  },

  // 点击商品查看详情
  onProductTap(e) {
    const product = e.currentTarget.dataset.item;
    wx.showToast({
      title: '商品详情',
      icon: 'none',
      duration: 1500
    });
  },

  // 取消收藏
  onCancelFavorite(e) {
    const id = e.currentTarget.dataset.id;
    const product = e.currentTarget.dataset.item;
    wx.showModal({
      title: '取消收藏',
      content: `确定要取消收藏「${product.name}」吗？`,
      confirmColor: '#d4a574',
      success: (res) => {
        if (res.confirm) {
          const list = this.data.favoriteList.filter(item => item.id !== id);
          this.setData({ favoriteList: list });
          wx.showToast({
            title: '已取消收藏',
            icon: 'success',
            duration: 1500
          });
        }
      }
    });
  }
});
