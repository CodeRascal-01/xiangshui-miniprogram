// pages/address/address.js
Page({
  data: {
    addressList: [
      {
        id: 1,
        name: '张小美',
        phone: '13800138001',
        province: '浙江省',
        city: '杭州市',
        district: '西湖区',
        detail: '文三路 478 号天苑大厦 12 楼',
        isDefault: true
      },
      {
        id: 2,
        name: '李先生',
        phone: '13900139002',
        province: '上海市',
        city: '上海市',
        district: '静安区',
        detail: '南京西路 1266 号恒隆广场 5 层',
        isDefault: false
      }
    ],
    showForm: false,
    isEdit: false,
    editId: null,
    formData: {
      name: '',
      phone: '',
      province: '',
      city: '',
      district: '',
      detail: '',
      isDefault: false
    }
  },

  onLoad() {
    // 页面加载
  },

  // 点击新增地址
  onAddAddress() {
    this.setData({
      showForm: true,
      isEdit: false,
      editId: null,
      formData: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        detail: '',
        isDefault: false
      }
    });
  },

  // 点击编辑地址
  onEditAddress(e) {
    const id = e.currentTarget.dataset.id;
    const address = this.data.addressList.find(item => item.id === id);
    if (address) {
      this.setData({
        showForm: true,
        isEdit: true,
        editId: id,
        formData: {
          name: address.name,
          phone: address.phone,
          province: address.province,
          city: address.city,
          district: address.district,
          detail: address.detail,
          isDefault: address.isDefault
        }
      });
    }
  },

  // 删除地址
  onDeleteAddress(e) {
    const id = e.currentTarget.dataset.id;
    const address = this.data.addressList.find(item => item.id === id);
    wx.showModal({
      title: '删除地址',
      content: `确定要删除「${address.name}」的收货地址吗？`,
      confirmColor: '#d4a574',
      success: (res) => {
        if (res.confirm) {
          const list = this.data.addressList.filter(item => item.id !== id);
          this.setData({ addressList: list });
          wx.showToast({
            title: '已删除',
            icon: 'success',
            duration: 1500
          });
        }
      }
    });
  },

  // 关闭表单弹窗
  onCloseForm() {
    this.setData({ showForm: false });
  },

  // 表单输入
  onFormInput(e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    this.setData({
      [`formData.${field}`]: value
    });
  },

  // 切换默认地址
  onSwitchDefault(e) {
    this.setData({
      'formData.isDefault': e.detail.value
    });
  },

  // 提交表单
  onSubmitForm() {
    const { name, phone, province, city, district, detail } = this.data.formData;

    // 表单验证
    if (!name.trim()) {
      wx.showToast({ title: '请输入收件人姓名', icon: 'none' });
      return;
    }
    if (!phone.trim() || !/^1\d{10}$/.test(phone.trim())) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }
    if (!province.trim() || !city.trim() || !district.trim()) {
      wx.showToast({ title: '请输入完整的省市区', icon: 'none' });
      return;
    }
    if (!detail.trim()) {
      wx.showToast({ title: '请输入详细地址', icon: 'none' });
      return;
    }

    if (this.data.isEdit) {
      // 编辑模式
      const list = this.data.addressList.map(item => {
        if (item.id === this.data.editId) {
          return {
            ...item,
            name: name.trim(),
            phone: phone.trim(),
            province: province.trim(),
            city: city.trim(),
            district: district.trim(),
            detail: detail.trim(),
            isDefault: this.data.formData.isDefault
          };
        }
        // 如果设为默认，取消其他默认
        if (this.data.formData.isDefault) {
          return { ...item, isDefault: false };
        }
        return item;
      });
      this.setData({ addressList: list, showForm: false });
      wx.showToast({ title: '修改成功', icon: 'success' });
    } else {
      // 新增模式
      let list = [...this.data.addressList];
      if (this.data.formData.isDefault) {
        list = list.map(item => ({ ...item, isDefault: false }));
      }
      const newId = list.length > 0 ? Math.max(...list.map(item => item.id)) + 1 : 1;
      list.push({
        id: newId,
        name: name.trim(),
        phone: phone.trim(),
        province: province.trim(),
        city: city.trim(),
        district: district.trim(),
        detail: detail.trim(),
        isDefault: this.data.formData.isDefault
      });
      this.setData({ addressList: list, showForm: false });
      wx.showToast({ title: '添加成功', icon: 'success' });
    }
  },

  // 阻止弹窗内部点击冒泡
  preventBubble() {}
});
