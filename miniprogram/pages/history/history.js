// 历史记录页 - 思想树
Page({
  data: {
    thoughts: [],
    totalCount: 0,
    page: 1,
    pageSize: 20,
    loading: false,
    hasMore: true
  },

  onLoad() {
    this.loadThoughts()
  },

  onShow() {
    // 刷新列表
    this.setData({ page: 1, thoughts: [] }, () => {
      this.loadThoughts()
    })
  },

  loadThoughts() {
    if (this.data.loading || !this.data.hasMore) return
    
    this.setData({ loading: true })
    
    wx.cloud.callFunction({
      name: 'getThoughts',
      data: {
        page: this.data.page,
        pageSize: this.data.pageSize
      }
    }).then(res => {
      const { success, data, total, hasMore } = res.result
      
      if (success) {
        this.setData({
          thoughts: [...this.data.thoughts, ...data],
          totalCount: total,
          hasMore: hasMore,
          page: this.data.page + 1
        })
      } else {
        console.error('获取失败:', res.result.error)
        wx.showToast({ title: '加载失败', icon: 'none' })
      }
    }).catch(err => {
      console.error('调用失败:', err)
      wx.showToast({ title: '网络错误', icon: 'none' })
    }).finally(() => {
      this.setData({ loading: false })
    })
  },

  loadMore() {
    this.loadThoughts()
  },

  viewDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/history/detail?id=${id}`
    })
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  }
})