// 云函数：AI 生成每日哲思
const tcb = require('@cloudbase/node-sdk')

exports.main = async (event, context) => {
  const { type = 'quote' } = event
  
  try {
    // 初始化 CloudBase 应用
    const app = tcb.init({
      env: 'cloud1-2g1n4jvac1a6f76f'
    })
    
    // 获取 AI 实例
    const ai = app.ai()
    
    // 创建模型
    const model = ai.createModel('hunyuan-exp')
    
    let prompt = ''
    if (type === 'quote') {
      prompt = `请生成一条中文哲学语录，要求：
1. 来自东方哲学（儒道释、阳明心学）或西方哲学（存在主义、斯多葛主义）
2. 简短有力，不超过30字
3. 附带作者名
4. 格式：语录内容 —— 作者

示例：
知人者智，自知者明。 —— 老子
未经审视的人生不值得过。 —— 苏格拉底`
    } else if (type === 'question') {
      prompt = `请生成一个中文哲学思考问题，要求：
1. 能触发深度自我反思
2. 简短，不超过25字
3. 是一个问句

示例：
你最近一次真正独处是什么时候？
如果没有人知道，你还会做现在的事吗？`
    }
    
    // 调用 AI 生成
    const result = await model.generateText({
      model: 'hunyuan-2.0-instruct-20251111',
      messages: [
        { role: 'system', content: '你是一位哲学导师，擅长用简短有力的语言启发思考。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8,
      maxTokens: 100
    })
    
    const content = result.text.trim()
    
    // 解析结果
    if (type === 'quote') {
      const match = content.match(/^(.+?)\s*——\s*(.+)$/)
      if (match) {
        return {
          success: true,
          quote: match[1].trim(),
          author: match[2].trim()
        }
      }
      // 如果没有匹配到格式，返回原始内容作为 quote
      return {
        success: true,
        quote: content,
        author: '哲人'
      }
    }
    
    return {
      success: true,
      content: content
    }
    
  } catch (err) {
    console.error('AI 生成失败:', err)
    return {
      success: false,
      error: '生成失败，使用备用内容',
      quote: '知行合一。',
      author: '王阳明',
      content: '此刻让你感到最真实的事情是什么？'
    }
  }
}