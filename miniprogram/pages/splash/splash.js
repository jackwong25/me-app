// 启动页 - CSS墨滴动画
Page({
  data: {
    inkStarted: false,
    showText: false,
    fadeOut: false
  },

  onLoad() {
    // 立即开始墨滴动画
    this.setData({
      inkStarted: true
    });

    // 2.5秒后显示文字
    setTimeout(() => {
      this.setData({ 
        showText: true 
      });
    }, 2500);

    // 5秒后整体淡出跳转
    setTimeout(() => {
      this.goToIndex();
    }, 5000);
  },

  goToIndex() {
    this.setData({ fadeOut: true });
    setTimeout(() => {
      wx.redirectTo({
        url: '/pages/index/index'
      });
    }, 800);
  }
});
