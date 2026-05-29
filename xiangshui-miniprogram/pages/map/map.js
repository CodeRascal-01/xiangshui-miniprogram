// pages/map/map.js
Page({
  data: {
    latitude: 38.0450,
    longitude: 114.5020,
    locationText: '38.0450, 114.5020',
    markers: [],
    stores: [
      {
        id: 1,
        name: '香水旗舰店（勒泰店）',
        address: '石家庄市长安区中山东路39号勒泰中心',
        time: '营业中 10:00-22:00',
        distance: '1.1km',
        latitude: 38.0458,
        longitude: 114.5150
      },
      {
        id: 2,
        name: '香水专柜（北国店）',
        address: '石家庄市长安区中山东路188号北国商城',
        time: '营业中 10:00-21:30',
        distance: '0.2km',
        latitude: 38.0472,
        longitude: 114.5020
      },
      {
        id: 3,
        name: '香水精品店（万象城店）',
        address: '石家庄市桥西区裕华路15号万象城',
        time: '营业中 09:30-22:00',
        distance: '1.9km',
        latitude: 38.0320,
        longitude: 114.4880
      },
      {
        id: 4,
        name: '香水体验馆（新百店）',
        address: '石家庄市桥西区中华大街18号新百广场',
        time: '营业中 10:00-21:00',
        distance: '2.4km',
        latitude: 38.0410,
        longitude: 114.4750
      },
      {
        id: 5,
        name: '香水生活馆（先天下店）',
        address: '石家庄市长安区中山东路326号先天下广场',
        time: '营业中 10:00-22:00',
        distance: '2.4km',
        latitude: 38.0380,
        longitude: 114.5280
      },
      {
        id: 6,
        name: '香水概念店（海悦店）',
        address: '石家庄市裕华区槐安东路105号海悦天地',
        time: '营业中 10:00-21:30',
        distance: '3.4km',
        latitude: 38.0180,
        longitude: 114.5210
      }
    ]
  },

  onLoad() {
    this.setMarkers()
  },

  // 设置地图标记（门店位置 + 当前位置）
  setMarkers() {
    const { latitude, longitude, stores } = this.data
    // 当前位置标记（蓝色）
    const myMarker = {
      id: 0,
      latitude: latitude,
      longitude: longitude,
      title: '我的位置',
      iconPath: '/images/marker.jpg',
      width: 28,
      height: 28,
      callout: {
        content: '📍 我的位置',
        display: 'ALWAYS',
        fontSize: 12,
        borderRadius: 6,
        padding: 6,
        bgColor: '#4A90D9',
        color: '#ffffff'
      },
      label: {
        content: '我',
        display: 'ALWAYS',
        fontSize: 11,
        color: '#ffffff',
        bgColor: '#4A90D9',
        borderRadius: 10,
        padding: 3,
        anchorX: 0,
        anchorY: -30
      }
    }
    // 门店标记
    const storeMarkers = stores.map(store => ({
      id: store.id,
      latitude: store.latitude,
      longitude: store.longitude,
      title: store.name,
      iconPath: '/images/marker.jpg',
      width: 28,
      height: 28,
      callout: {
        content: store.name,
        display: 'ALWAYS',
        fontSize: 12,
        borderRadius: 6,
        padding: 6,
        bgColor: '#ffffff',
        color: '#333333'
      }
    }))
    this.setData({ markers: [myMarker, ...storeMarkers] })
  },

  // 点击门店
  goStore(e) {
    const index = e.currentTarget.dataset.index
    const store = this.data.stores[index]
    wx.openLocation({
      latitude: store.latitude,
      longitude: store.longitude,
      name: store.name,
      address: store.address,
      scale: 16
    })
  }
})
