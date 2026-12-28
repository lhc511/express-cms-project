import express from 'express';
import * as roleController from '../../controller/roleController.mjs';

const routerRole = express.Router();//创建路由实例

//给router对象添加方法
routerRole.post('/list', roleController.roleList)
routerRole.get('/:id/menu', roleController.getMenu)
routerRole.patch('/:id', roleController.changeOneRoleData)
routerRole.post('/', roleController.createOneRoleData)
routerRole.delete('/:id', roleController.deleteRoleData)

export {routerRole}
