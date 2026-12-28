import express from 'express';
import * as menuController from '../../controller/menuController.mjs';

const routerMenu = express.Router();//创建路由实例

//给router对象添加方法
routerMenu.post('/list', menuController.menuList)

export {routerMenu}
