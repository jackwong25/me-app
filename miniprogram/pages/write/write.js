// 写思考页面

const dailyData = require('../../utils/daily-data-simple.js');

Page({
  data: {
    dailyQuestion: '',
    dailyQuote: '',
    content: '',
    dayIndex: 0,
    saving: false
  },

  onLoad() {
    this.loadDailyContent();
  },

  loadDailyContent() {
    // 尝试从缓存读取今日内容（与首页共享缓存）
    const today = new Date().toISOString().split('T')[0];
    const cached = wx.getStorageSync('dailyContent_' + today);
    
    if (cached) {
      console.log('[Write] 使用缓存内容');
      this.setData({
        dailyQuestion: cached.question,
        dailyQuote: cached.quote,
        dayIndex: this.getDayIndex()
      });
    } else {
      // 使用备用数据
      console.log('[Write] 使用备用数据');
      const dayIndex = this.getDayIndex();
      const data = dailyData[dayIndex] || dailyData[0];
      this.setData({
        dailyQuestion: data.question,
        dailyQuote: data.quote,
        dayIndex: dayIndex
      });
    }
  },

  getDayIndex() {
    const startDate = new Date('2026-03-26');
    const today = new Date();
    const diffTime = today - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays % 30;
  },

  onInput(e) {
    this.setData({
      content: e.detail.value
    });
  },

  saveThought() {
    if (!this.data.content.trim()) {
      wx.showToast({ title: '请先写下思考', icon: 'none' });
      return;
    }

    this.setData({ saving: true });

    // 调用云函数保存到数据库
    wx.cloud.callFunction({
      name: 'saveThought',
      data: {
        content: this.data.content,
        question: this.data.dailyQuestion,
        quote: this.data.dailyQuote,
        date: new Date().toISOString().split('T')[0]
      }
    }).then(res => {
      const { success, error } = res.result;
      
      if (success) {
        wx.showToast({
          title: '已保存',
          icon: 'success',
          duration: 1500
        });
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      } else {
        wx.showToast({ title: error || '保存失败', icon: 'none' });
      }
    }).catch(err => {
      console.error('保存失败:', err);
      wx.showToast({ title: '网络错误，请重试', icon: 'none' });
    }).finally(() => {
      this.setData({ saving: false });
    });
  },

  // 跳转到历史记录
  goHistory() {
    wx.navigateTo({
      url: '/pages/history/history'
    });
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  }
});
