export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '首页',
      pageOrientation: 'landscape'
    })
  : {
      navigationBarTitleText: '首页',
      pageOrientation: 'landscape'
    }
