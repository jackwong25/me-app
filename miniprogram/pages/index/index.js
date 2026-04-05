// 首页 - 每日哲思
// 极简交互，专注内容

// 引入30天内容数据
let dailyData = [];
try {
  dailyData = require('../../utils/daily-data-simple.js');
  console.log('[Index] 数据加载成功:', dailyData.length, '条');
} catch (e) {
  console.error('[Index] 数据加载失败:', e);
}

Page({
  data: {
    dailyQuote: '',
    dailyAuthor: '',
    dailyQuestion: '',
    isBreathing: true,
    errorMsg: ''
  },

  onLoad(options) {
    console.log('[Index] onLoad 开始', options);
    const startTime = Date.now();
    
    try {
      this.loadDailyContent();
      console.log('[Index] 内容加载耗时:', Date.now() - startTime, 'ms');
    } catch (e) {
      console.error('[Index] loadDailyContent 错误:', e);
      this.setData({ errorMsg: '内容加载失败: ' + e.message });
    }
    
    console.log('[Index] onLoad 完成');
  },

  onShow() {
    console.log('[Index] onShow');
    this.setData({ isBreathing: true });
  },

  onHide() {
    console.log('[Index] onHide');
    this.setData({ isBreathing: false });
  },

  onReady() {
    console.log('[Index] onReady');
  },

  onError(err) {
    console.error('[Index] 页面错误:', err);
  },

  loadDailyContent() {
    console.log('[Index] loadDailyContent 开始');
    
    // 尝试从缓存读取今日内容
    const today = new Date().toISOString().split('T')[0];
    const cached = wx.getStorageSync('dailyContent_' + today);
    
    if (cached) {
      console.log('[Index] 使用缓存内容');
      this.setData({
        dailyQuote: cached.quote,
        dailyAuthor: cached.author,
        dailyQuestion: cached.question
      });
      return;
    }
    
    // 调用 AI 生成
    this.generateDailyContent();
  },

  async generateDailyContent() {
    console.log('[Index] 调用 AI 生成每日内容');
    
    try {
      // 生成每日一语
      const quoteRes = await wx.cloud.callFunction({
        name: 'generateDailyContent',
        data: { type: 'quote' }
      });
      
      // 生成每日一问
      const questionRes = await wx.cloud.callFunction({
        name: 'generateDailyContent',
        data: { type: 'question' }
      });
      
      const quoteData = quoteRes.result;
      const questionData = questionRes.result;
      
      if (quoteData.success && questionData.success) {
        const content = {
          quote: quoteData.quote || '知行合一。',
          author: quoteData.author || '王阳明',
          question: questionData.content || '此刻让你感到最真实的事情是什么？'
        };
        
        // 缓存今日内容
        const today = new Date().toISOString().split('T')[0];
        wx.setStorageSync('dailyContent_' + today, content);
        
        this.setData({
          dailyQuote: content.quote,
          dailyAuthor: content.author,
          dailyQuestion: content.question
        });
        
        console.log('[Index] AI 生成完成');
      } else {
        throw new Error('生成失败');
      }
    } catch (err) {
      console.error('[Index] AI 生成失败:', err);
      // 使用备用数据
      this.loadFallbackContent();
    }
  },

  loadFallbackContent() {
    console.log('[Index] 使用备用数据');
    const dayIndex = this.getDayIndex();
    const today = dailyData[dayIndex] || dailyData[0];
    
    this.setData({
      dailyQuote: today.quote,
      dailyAuthor: today.author,
      dailyQuestion: today.question
    });
  },

  getDayIndex() {
    // 根据日期获取索引（0-29循环）
    const startDate = new Date('2026-03-26'); // 项目开始日期
    const today = new Date();
    const diffTime = today - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const index = diffDays % 30; // 循环30天内容
    console.log('[Index] getDayIndex:', { startDate, today, diffDays, index });
    return index;
  },

  goWrite() {
    console.log('[Index] goWrite 点击');
    wx.navigateTo({
      url: '/pages/write/write',
      success: () => console.log('[Index] 跳转成功'),
      fail: (err) => console.error('[Index] 跳转失败:', err)
    });
  },

  goHistory() {
    console.log('[Index] goHistory 点击');
    wx.navigateTo({
      url: '/pages/history/history',
      success: () => console.log('[Index] 跳转成功'),
      fail: (err) => console.error('[Index] 跳转失败:', err)
    });
  }
});
