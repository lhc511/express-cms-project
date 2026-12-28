import express from 'express';
import {routerUser} from "./router/user.mjs";
import {routerRole} from "./router/role.mjs";
import {routerDepartment} from "./router/department.mjs";
import {routerMenu} from "./router/menu.mjs";
import {routerGoods} from "./router/goods.mjs";

const rootRouter = express.Router();//创建路由实例

//按请求地址把各个业务领域的路由分发到对应的子路由中
rootRouter.use('/', routerUser)
rootRouter.use('/role', routerRole)
rootRouter.use('/department', routerDepartment)
rootRouter.use('/menu', routerMenu)
rootRouter.use('/goods', routerGoods)

export {rootRouter}

// ===== 原 app.mjs、router/index.mjs 中关于路由挂载的笔记，原文保留 =====
// 表示将所有以 '/api/v1' 开头的请求交给这个router处理，而router又
// 定义了 '/video' 和 '/user' 子路由，所以最终完整的路径是 '/api/v1/video' 和 '/api/v1/user' 等。
// app.use('/api/v1', router)
// app.use('/v1', rootRouter)
// app.use('/aa',(req, res)=>{
//     // res.send('success')
//     // res.send('./index.html')
//     res.sendFile(path.join(__dirname, 'index.html'))
// })

// commonjs写法
// router.use('/video', require('./video.mjs'));    //将 ./video.mjs 模块导出的内容，挂载到路由路径 /video 上。
// 作用：所有以 /video.mjs 开头的 HTTP 请求，都会交给 ./video.mjs 模块导出的中间件或路由对象来处理。
// 典型用途：假设 video.mjs 是一个独立的路由文件，内部定义了 /video.mjs 下的子路由（如 /video.mjs/play、/video.mjs/info），或者是一个处理该路径的中间件函数。
