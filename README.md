# AngularJS 示例应用

这是一个使用 AngularJS 构建的简单单页应用（SPA）示例，包含了多个页面和基本的路由功能。

## 项目结构

```
fe-angularjs/
├── index.html              # 主页面
├── app.js                  # AngularJS 应用配置和路由
├── package.json            # 项目依赖配置
├── styles.css              # 样式文件
├── controllers/            # 控制器目录
│   ├── homeController.js   # 首页控制器
│   ├── aboutController.js  # 关于页面控制器
│   └── contactController.js # 联系页面控制器
└── views/                  # 视图模板目录
    ├── home.html          # 首页模板
    ├── about.html         # 关于页面模板
    └── contact.html       # 联系页面模板
```

## 功能特性

- ✅ 三个页面：首页、关于、联系
- ✅ 单页应用（SPA）架构
- ✅ AngularJS 路由导航
- ✅ 响应式设计
- ✅ 表单验证
- ✅ 现代化的 UI 设计

## 安装依赖

首先，确保你已经安装了 Node.js 和 npm。

然后安装项目依赖：

```bash
npm install
```

## 启动项目

### 方法一：使用 npm 脚本（推荐）

```bash
npm start
```

这个命令会自动启动服务器并在浏览器中打开应用。

### 方法二：使用 http-server

如果你想要更多控制，可以单独启动服务器：

```bash
npm run serve
```

然后在浏览器中访问：`http://localhost:8080`

## 访问应用

启动服务器后，你可以通过以下方式访问：

- **首页**: http://localhost:8080/#!/ 或 http://localhost:8080
- **关于页面**: http://localhost:8080/#!/about
- **联系页面**: http://localhost:8080/#!/contact

## 技术栈

- **AngularJS 1.8.3** - JavaScript 框架
- **AngularJS Route** - 路由模块
- **HTML5** - 标记语言
- **CSS3** - 样式表
- **http-server** - 本地开发服务器

## 使用说明

1. 导航栏：使用顶部导航栏可以在不同页面之间切换
2. 首页：展示了应用的主要特性
3. 关于页面：显示项目信息和技术栈
4. 联系页面：包含一个联系表单，可以进行基本的表单验证

## 注意事项

- 这个项目使用的是 AngularJS 1.x（也称为 Angular 1），不是 Angular 2+
- 如果遇到端口占用问题，可以修改 `package.json` 中的端口号
- 建议使用现代浏览器（Chrome、Firefox、Edge 等）

## 开发建议

- 可以使用浏览器的开发者工具查看 AngularJS 的作用域和绑定
- 尝试修改控制器中的数据，观察页面变化
- 可以添加更多页面和功能来扩展应用


