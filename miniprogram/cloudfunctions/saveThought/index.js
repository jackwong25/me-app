// 云函数：保存思考记录
const cloud = require('wx-server-sdk')
cloud.init({ env: 'cloud1-2g1n4jvac1a6f76f' })
const db = cloud.database()

exports.main = async (event, context) => {
  const { content, quote, question, date } = event
  const { OPENID } = cloud.getWXContext()
  
  if (!content || !content.trim()) {
    return { error: '内容不能为空' }
  }
  
  try {
    const result = await db.collection('thoughts').add({
      data: {
        _openid: OPENID,
        content: content.trim(),
        quote: quote || '',
        question: question || '',
        date: date || new Date().toISOString().split('T')[0],
        createdAt: db.serverDate(),
        updatedAt: db.serverDate()
      }
    })
    
    return {
      success: true,
      id: result._id,
      message: '保存成功'
    }
  } catch (err) {
    console.error('保存失败:', err)
    return { error: '保存失败', detail: err.message }
  }
}