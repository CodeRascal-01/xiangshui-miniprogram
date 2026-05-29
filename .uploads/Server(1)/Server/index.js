var express = require('express');// 1. 加载 Express 框架模块

var app = express();    // 2. 创建express应用实例

app.use(express.static('./htdocs'));  // 3.  设置静态资源目录：将htdocs文件夹作为静态根目录
// 4. 启动服务器
app.listen(3000, res => {
  console.log('127.0.0.1:3000启动成功');
});
