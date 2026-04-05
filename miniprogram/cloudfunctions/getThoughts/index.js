// 云函数：获取历史思考记录
const cloud = require('wx-server-sdk')
cloud.init({ env: 'cloud1-2g1n4jvac1a6f76f' })
const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const { page = 1, pageSize = 20 } = event
  const { OPENID } = cloud.getWXContext()
  
  try {
    const countResult = await db.collection('thoughts').where({
      _openid: OPENID
    }).count()
    
    const total = countResult.total
    
    const { data } = await db.collection('thoughts')
      .where({ _openid: OPENID })
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get()
    
    return {
      success: true,
      data,
      total,
      page,
      pageSize,
      hasMore: total > page * pageSize
    }
  } catch (err) {
    console.error('获取失败:', err)
    return { error: '获取失败', detail: err.message }
  }
}