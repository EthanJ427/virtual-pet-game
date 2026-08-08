# 🐣 电子宠物 Virtual Pet Game

一个纯前端的网页养成小游戏（原生 HTML / CSS / JS，无依赖）。养一只从蛋开始孵化、逐渐长大的小宠物：喂食、玩耍、洗澡、睡觉，照顾好它的四项状态（饱食、心情、清洁、精力），它会随年龄经历「蛋 → 幼年 → 少年 → 成年」四个阶段。进度自动保存在浏览器 `localStorage` 中，刷新页面也不会丢失。

## 本地运行

直接用浏览器打开 `index.html` 即可，无需安装任何依赖或构建工具。

## 项目结构

```
virtual-pet-game/
├── index.html   # 页面结构
├── style.css    # 样式与动画
├── script.js    # 游戏逻辑
└── README.md
```

## 部署到 GitHub Pages

1. 新建仓库并推送本项目：
   ```bash
   cd virtual-pet-game
   git init
   git add .
   git commit -m "init: virtual pet game"
   git branch -M main
   git remote add origin <你的仓库地址>
   git push -u origin main
   ```
2. 在仓库 Settings → Pages 中，Source 选择 `main` 分支、根目录，保存后即可通过 GitHub Pages 链接访问。

## 后续可以扩展的方向

- 增加更多互动动作（例如带宠物出门散步）
- 加入商店系统，用「陪伴积分」购买食物或装饰
- 引入更多宠物形态/皮肤供选择
- 加入音效与背景音乐
