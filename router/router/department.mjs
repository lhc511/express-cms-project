import express from 'express';
import * as departmentController from '../../controller/departmentController.mjs';

const routerDepartment = express.Router();//创建路由实例

//给router对象添加方法
routerDepartment.post('/list', departmentController.departmentList)

export {routerDepartment}
