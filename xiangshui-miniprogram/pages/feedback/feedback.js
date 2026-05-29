// pages/feedback/feedback.js
Page({
  data: {
    feedbackTypes: ['商品问题', '物流问题', '服务态度', '功能建议', '其他'],
    selectedType: '',
    content: '',
    images: [],
    maxImages: 3,
    maxLength: 500
  },

  // 选择反馈类型
  onSelectType(e) {
    this.setData({
      selectedType: e.currentTarget.dataset.type
    });
  },

  // 输入内容
  onInputContent(e) {
    const value = e.detail.value;
    if (value.length > this.data.maxLength) return;
    this.setData({
      content: value
    });
  },

  // 选择图片
  onChooseImage() {
    const remaining = this.data.maxImages - this.data.images.length;
    if (remaining <= 0) {
      wx.showToast({
        title: '最多上传3张图片',
        icon: 'none'
      });
      return;
    }
    wx.chooseImage({
      count: remaining,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const newImages = res.tempFilePaths;
        this.setData({
          images: this.data.images.concat(newImages)
        });
      }
    });
  },

  // 删除图片
  onDeleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({
      images: images
    });
  },

  // 提交反馈
  onSubmit() {
    if (!this.data.selectedType) {
      wx.showToast({
        title: '请选择反馈类型',
        icon: 'none'
      });
      return;
    }
    if (!this.data.content.trim()) {
      wx.showToast({
        title: '请填写反馈内容',
        icon: 'none'
      });
      return;
    }
    wx.showToast({
      title: '感谢您的反馈',
      icon: 'success'
    });
    // 延迟返回上一页
    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
});
