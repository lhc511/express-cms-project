import {log} from "debug";

export default async function (searchCondition, dataBaseCollection) {
    //剔除offset, size,两个字段
    // 的意思是：把左边已经点过名的 offset、size 拿走之后，剩下的所有属性收进一个新对象
    // 所以 where 天生就不包含 offset 和 size
    const {offset, size, ...where} = searchCondition
    // console.log('where =', where)   // 里面已经没有 offset、size 了

    //存放查询条件的数组
    const query = {}
    //Object.entries(where)返回一个二元数组,每个子数组存放对象属性中的属性和值 [['键','值'],...]
    for (const [key, value] of Object.entries(where)) {
        // 跳过空值：''、null、undefined、空数组  循环下一个
        if (value === '' || value === null || value === undefined) continue
        // 遍历到createAt时value是一个数组  length为0说明前端没有输入时间。
        if (Array.isArray(value) && value.length === 0) continue
        //createAt 是数组 → 时间范围
        if (key === 'createAt' && Array.isArray(value)) {
            const [start, end] = value
            console.log('where:',start)

            //创建一个对象
            query.createdAt = {}
            //给对象中添加查询规则
            // { createAt: { $gte: ..., $lte: ... } }
            //去查 createAt 这个字段，它的值必须同时满足 >= start 和 <= end。
            if (start) query.createdAt.$gte = new Date(start)
            if (end) query.createdAt.$lte = new Date(end)
            continue
        }
        //其他字段：按需选择模糊 or 精确
        if (key === 'name' || key === 'realname' || key === 'cellphone' || key === 'intro') {
            // 字符串模糊查询，不区分大小写
            //规则 {key:{$regex: value, $options: 'i'}}  数据中包含value并忽略大小写
            query[key] = {$regex: value, $options: 'i'}
        } else if (key === 'enable') {
            // enable 如果是 '0'/'1' 字符串，转成布尔/数字
            // 按你数据库实际类型改
            query[key] = value === '1' || value === true || value === 1
        } else {
            // id 等其他字段：精确匹配
            query[key] = value
        }
    }
    // console.log('query:',query)

    //query是一个对象，里面在查询时默认必须全部满足，也可以显示声明or(即满足其一)
    // 当query为 {} 时表示查全部
    // console.log('最终 query =', query)

    //分页数
    const skip = (Number(offset) - 1) * Number(size) || 0
    const limit = Number(size) || 10

    //Promise.all 把多个 Promise 打包，等所有都完成，然后按顺序把结果给你：
    const [list, totalCount] = await Promise.all([
        //query:按照query中的规则查  .skip(skip)——跳过前 N 条  .limit(limit)——只取 N 条
        // .lean()——返回纯JS对象。 不加 .lean()，mongoose 返回的是mongoose 文档对象，带一堆方法和 getter/setter，比较重。
        dataBaseCollection.find(query).sort({id:-1}).skip(skip).limit(limit).lean(),
        //一共有多少条符合 给一个数字
        dataBaseCollection.countDocuments(query)
    ])

    // console.log('list:',list)
    // console.log('list:',list,'totalCount:', totalCount)
    return {'list': list, totalCount}
}

