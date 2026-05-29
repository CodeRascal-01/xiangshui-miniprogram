// pages/history/history.js
const app = getApp()

function formatTime(date) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  return `${year}-${month < 10 ? '0' + month : month}-${day < 10 ? '0' + day : day} ${hour < 10 ? '0' + hour : hour}:${minute < 10 ? '0' + minute : minute}`
}

function getDateLabel(dateStr) {
  const today = new Date()
  const todayStr = `${today.getFullYear()}-${today.getMonth() + 1 < 10 ? '0' + (today.getMonth() + 1) : today.getMonth() + 1}-${today.getDate() < 10 ? '0' + today.getDate() : today.getDate()}`

  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = `${yesterday.getFullYear()}-${yesterday.getMonth() + 1 < 10 ? '0' + (yesterday.getMonth() + 1) : yesterday.getMonth() + 1}-${yesterday.getDate() < 10 ? '0' + yesterday.getDate() : yesterday.getDate()}`

  const dateOnly = dateStr.split(' ')[0]
  if (dateOnly === todayStr) return '今天'
  if (dateOnly === yesterdayStr) return '昨天'
  return '更早'
}

Page({
  data: {
    groupedRecords: [],
    isEmpty: false
  },

  onLoad() {
    this.loadRecords()
  },

  onShow() {
    this.loadRecords()
  },

  loadRecords() {
    const now = new Date()
    const records = [
      {
        id: 1,
        name: 'CHANEL N°5',
        price: 980,
        image: '/images/CHANEL N°5 经典香水.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 14, 30))
      },
      {
        id: 2,
        name: 'DIOR迪奥小姐',
        price: 860,
        image: '/images/DIOR 迪奥小姐.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 11, 20))
      },
      {
        id: 3,
        name: 'YSL黑鸦片',
        price: 720,
        image: '/images/YSL 黑鸦片.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 15))
      },
      {
        id: 4,
        name: 'GUCCI罪爱',
        price: 680,
        image: '/images/GUCCI 罪爱.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 18, 45))
      },
      {
        id: 5,
        name: '祖玛珑蓝风铃',
        price: 580,
        image: '/images/祖玛珑蓝风铃.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 15, 10))
      },
      {
        id: 6,
        name: '爱马仕大地',
        price: 760,
        image: '/images/爱马仕大地.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 10, 30))
      },
      {
        id: 7,
        name: 'Tom Ford乌木沉香',
        price: 1280,
        image: '/images/Tom Ford 乌木沉香.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3, 16, 20))
      },
      {
        id: 8,
        name: 'Acqua di Parma',
        price: 480,
        image: '/images/Acqua di Parma.jpg',
        time: formatTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5, 13, 50))
      }
    ]

    const groupMap = {}
    records.forEach(item => {
      const label = getDateLabel(item.time)
      if (!groupMap[label]) {
        groupMap[label] = []
      }
      groupMap[label].push(item)
    })

    const order = ['今天', '昨天', '更早']
    const groupedRecords = []
    order.forEach(key => {
      if (groupMap[key]) {
        groupedRecords.push({ label: key, items: groupMap[key] })
      }
    })

    this.setData({
      groupedRecords,
      isEmpty: records.length === 0
    })
  },

  onProductTap(e) {
    const name = e.currentTarget.dataset.name
    wx.showToast({
      title: '商品详情',
      icon: 'none',
      duration: 1500
    })
  },

  onClearAll() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有浏览记录吗？',
      confirmColor: '#d4a574',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            groupedRecords: [],
            isEmpty: true
          })
          wx.showToast({
            title: '已清空',
            icon: 'success',
            duration: 1500
          })
        }
      }
    })
  }
})
