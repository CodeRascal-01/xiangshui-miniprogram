// pages/category/category.js
Page({
  data: {
    activeIndex: 0,
    categories: [
      { id: 1, name: '花香调' },
      { id: 2, name: '木质调' },
      { id: 3, name: '柑橘调' },
      { id: 4, name: '东方调' },
      { id: 5, name: '清新调' },
      { id: 6, name: '运动型' }
    ],
    allProducts: {
      0: [
        { id: 101, name: 'CHANEL N°5', desc: '经典花香调', price: '890', image: '/images/CHANEL N°5 经典香水.jpg' },
        { id: 102, name: 'DIOR 迪奥小姐', desc: '牡丹花香调', price: '760', image: '/images/DIOR 迪奥小姐.jpg' },
        { id: 103, name: 'Lancôme 美丽人生', desc: '玫瑰花香调', price: '680', image: '/images/Lancôme 美丽人生.jpg' }
      ],
      1: [
        { id: 201, name: '爱马仕大地', desc: '木质香调', price: '650', image: '/images/爱马仕大地.jpg' },
        { id: 202, name: 'Tom Ford 乌木沉香', desc: '东方木质调', price: '1280', image: '/images/Tom Ford 乌木沉香.jpg' },
        { id: 203, name: 'Burberry 英伦风尚', desc: '木质辛香调', price: '580', image: '/images/Burberry 英伦风尚.jpg' }
      ],
      2: [
        { id: 301, name: 'Acqua di Parma', desc: '意大利柑橘调', price: '520', image: '/images/Acqua di Parma.jpg' },
        { id: 302, name: 'Hermès 尼罗河花园', desc: '青绿柑橘调', price: '680', image: '/images/Hermès 尼罗河花园.jpg' }
      ],
      3: [
        { id: 401, name: 'YSL 黑鸦片', desc: '东方花香调', price: '680', image: '/images/YSL 黑鸦片.jpg' },
        { id: 402, name: 'GUCCI 罪爱', desc: '东方果香调', price: '720', image: '/images/GUCCI 罪爱.jpg' }
      ],
      4: [
        { id: 501, name: '祖玛珑蓝风铃', desc: '清新花香调', price: '580', image: '/images/祖玛珑蓝风铃.jpg' },
        { id: 502, name: 'CK One', desc: '清新中性调', price: '380', image: '/images/CK One.jpg' }
      ],
      5: [
        { id: 601, name: 'Adidas 运动香水', desc: '活力运动调', price: '180', image: '/images/Adidas 运动香水.jpg' },
        { id: 602, name: 'KAIFEINA GIQ', desc: '清新运动调', price: '200', image: '/images/KAIFEINA GIQ.jpg' }
      ]
    },
    products: []
  },

  onLoad() {
    this.setData({ products: this.data.allProducts[0] })
  },

  switchCategory(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      activeIndex: index,
      products: this.data.allProducts[index]
    })
  },

  goDetail(e) {
    wx.showToast({ title: '商品ID: ' + e.currentTarget.dataset.id, icon: 'none' })
  },

  addToCart(e) {
    wx.showToast({ title: '已加入购物车', icon: 'success' })
  }
})
