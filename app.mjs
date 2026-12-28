import express from "express";
import {rootRouter} from './router/index.mjs'
//直接app.use(rootRouter)会派发到该路由对象中注册的路由，前面不会有其他路由字符
// import cors from "cors";            //cors跨域处理
import morgan from "morgan"         //记录日志
const app = express()

app.use(express.json())//解析客户端发来的json文件
app.use(express.urlencoded())     //使用urlencoded的请求类型
// app.use(cors())                   //此处必须要用cors()  用于跨域
app.use(morgan('dev'));   //传入的参数指在开发模式下运行记录日志
// 会在控制台输出类似：
//     POST /api/users 200 15.231 ms - 45

// 兜底：所有路由都没匹配上时执行
app.use((req, res,next) => {
    next()
  // res.redirect('/')
})

app.use(rootRouter)

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})
