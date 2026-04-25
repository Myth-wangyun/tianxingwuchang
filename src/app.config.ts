export default defineAppConfig({
  pages: [
    'pages/start/index',
    'pages/index/index',
    'pages/abilities/index',
    'pages/regions/index',
    'pages/npc/index',
    'pages/anomalies/index',
    'pages/shop/index',
    'pages/fragments/index',
    'pages/story/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#1e293b',
    navigationBarTitleText: '天行无常',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#94a3b8',
    selectedColor: '#f59e0b',
    backgroundColor: '#0f172a',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '主页',
        iconPath: './assets/tabbar/home.png',
        selectedIconPath: './assets/tabbar/home-active.png',
      },
      {
        pagePath: 'pages/shop/index',
        text: '商店',
        iconPath: './assets/tabbar/shopping-bag.png',
        selectedIconPath: './assets/tabbar/shopping-bag-active.png',
      },
      {
        pagePath: 'pages/fragments/index',
        text: '图鉴',
        iconPath: './assets/tabbar/book.png',
        selectedIconPath: './assets/tabbar/book-active.png',
      }
    ]
  }
})
