// ME App - 极简哲思向自我提升应用
// MVP 版本：每日哲思 + 思考记录

App({
  onLaunch() {
    console.log('ME App 启动');
    
    // 初始化云开发
    wx.cloud.init({
      env: 'cloud1-2g1n4jvac1a6f76f',
      traceUser: true
    });
    console.log('[App] 云开发初始化完成');
    
    // 检查是否是首次启动
    const hasLaunched = wx.getStorageSync('hasLaunched');
    if (!hasLaunched) {
      wx.setStorageSync('hasLaunched', true);
    }
    
    // 捕获全局错误，过滤掉开发工具的误报
    wx.onError((err) => {
      // 忽略 WAServiceMainContext 的 timeout 错误
      if (err && err.includes && err.includes('WAServiceMainContext') && err.includes('timeout')) {
        console.log('[App] 忽略框架 timeout 误报');
        return;
      }
      console.error('[App] 全局错误:', err);
    });
    
    // 捕获未处理的 Promise 错误
    wx.onUnhandledRejection((res) => {
      console.error('[App] 未处理的 Promise 错误:', res);
    });
  },

  globalData: {
    version: '1.0.0',
    theme: 'light'
  }
});
