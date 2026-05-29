# 香水售卖微信小程序

## 项目简介

这是一款基于微信平台开发的在线香水购物小程序，为用户提供便捷的香水浏览、选购和购买体验。

## 功能特性

### 1. 首页
- 背景音乐播放控制
- 轮播图展示
- 搜索功能
- 热门推荐商品
- 新品上市展示
- 品牌故事介绍

### 2. 分类页面
- 左侧分类导航（花香调、木质调、柑橘调、东方调、清新调、运动型）
- 右侧商品列表展示
- 加入购物车功能

### 3. 视频页面
- 香水评测视频在线播放
- 弹幕发送功能
- 视频列表切换

### 4. 门店页面
- 地图定位附近门店
- 门店信息展示
- 一键导航功能

### 5. 个人中心
- 用户头像显示与修改
- 昵称展示
- 个性签名编辑
- 功能菜单（订单、购物车、收藏、地址、优惠券）
- 联系客服

### 6. 登录页面
- 账号密码登录
- 微信一键登录
- 登录状态缓存

## 技术栈

- WXML - 页面结构
- WXSS - 样式设计
- JavaScript - 逻辑处理
- 微信小程序原生API

## 项目结构

```
香水售卖小程序/
├── app.js              # 小程序入口
├── app.json            # 全局配置
├── app.wxss            # 全局样式
├── sitemap.json        # 站点地图
├── README.md           # 项目说明
├── pages/              # 页面目录
│   ├── index/          # 首页
│   ├── category/       # 分类页
│   ├── video/          # 视频页
│   ├── map/            # 门店页
│   ├── profile/        # 个人中心
│   └── login/          # 登录页
├── utils/              # 工具函数
│   └── util.js
└── images/             # 图片资源（需自行添加）
    ├── home.png
    ├── home-active.png
    ├── category.png
    ├── category-active.png
    ├── video.png
    ├── video-active.png
    ├── map.png
    ├── map-active.png
    ├── profile.png
    ├── profile-active.png
    ├── banner1.png
    ├── banner2.png
    ├── banner3.png
    ├── product1.png ~ product8.png
    ├── video-poster1.png ~ video-poster4.png
    ├── story.png
    ├── logo.png
    ├── default-avatar.png
    └── marker.png
```

## 使用说明

### 1. 准备工作

1. 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 注册微信小程序账号，获取 AppID

### 2. 导入项目

1. 打开微信开发者工具
2. 点击 "导入项目"
3. 选择 `香水售卖小程序` 文件夹
4. 填写你的 AppID
5. 点击 "导入"

### 3. 添加图片资源

由于图片资源未包含在代码中，你需要自行准备以下图片并放入 `images` 文件夹：

**TabBar 图标**（建议尺寸 81x81px）：
- home.png / home-active.png
- category.png / category-active.png
- video.png / video-active.png
- map.png / map-active.png
- profile.png / profile-active.png

**首页图片**：
- banner1.png ~ banner3.png（轮播图，建议 750x400）
- product1.png ~ product8.png（商品图，建议 400x400）
- story.png（品牌故事图，建议 750x300）

**视频页图片**：
- video-poster1.png ~ video-poster4.png（视频封面，建议 400x300）

**其他图片**：
- logo.png（登录页logo，建议 200x200）
- default-avatar.png（默认头像，建议 200x200）
- marker.png（地图标记，建议 50x50）

### 4. 配置说明

如需修改背景音乐，请编辑 `pages/index/index.js` 中的音乐地址：

```javascript
bgMusic.src = 'https://www.example.com/music.mp3'
```

如需修改视频地址，请编辑 `pages/video/video.js` 中的视频源：

```javascript
src: 'https://www.example.com/perfume1.mp4'
```

## 开发注意事项

1. **地图功能**：需要在微信公众平台申请地图相关权限
2. **登录功能**：需要在微信公众平台配置登录域名
3. **背景音乐**：需要在 `app.json` 中配置 `requiredBackgroundModes`
4. **视频播放**：建议视频文件托管在支持 HTTPS 的服务器上

## 期末要求对照

| 要求 | 实现情况 |
|------|---------|
| 首页展示 + 背景音乐 | ✅ 已完成 |
| 个人中心（头像、昵称、签名） | ✅ 已完成 |
| 生活服务 + 位置定位 | ✅ 已完成 |
| 视频播放 + 弹幕 | ✅ 已完成 |
| 用户登录 + 缓存存储 | ✅ 已完成 |
| tabBar 标签栏 | ✅ 已完成 |
| 导航栏主题一致 | ✅ 已完成 |
| 至少四个界面 | ✅ 共6个页面 |

## 作者信息

- 班级：22级计算机科学与技术5班
- 学号：（请填写）
- 姓名：（请填写）
- 日期：2026年5月

## 许可证

本项目仅供学习交流使用。
