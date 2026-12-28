import express from 'express';
import * as userController from '../../controller/userController.mjs';
import * as userValidator from "../../middleware/validator/userValidator.mjs";

const routerUser = express.Router();//创建路由实例

//给router对象添加方法
routerUser.post("/register",   //请求路由
    userValidator.register,     //验证中间件
    userController.register           //验证通过后执行register函数
);

routerUser.post("/login", userValidator.login, userController.login)

routerUser.get("/users/:id", userValidator.getUserInfo, userController.getUserLogin)
// 当在jwtFun.verifyToken中给 req参数添加了新的属性 在 userController.list 中同样可以访问该属性
routerUser.post('/users/list', userController.userlist)
routerUser.patch('/users/:id', userController.changeOneData)
routerUser.post('/users', userController.createNewData)
routerUser.delete('/users/:id', userController.deleteUserData)

export {routerUser}

// ===== 原 app.mjs 中注释掉的旧路由，原文保留 =====
// app.put('/lists', jwtFun.verifyToken, userController.update)
