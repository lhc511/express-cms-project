import express from 'express';
import * as goodsController from '../../controller/goodsController.mjs';
import * as echartsController from '../../controller/echartsController.mjs';

const routerGoods = express.Router();//创建路由实例

//给router对象添加方法
routerGoods.post('/list', goodsController.goodsList)

//echarts
routerGoods.get('/category/count', echartsController.echartsCount)
routerGoods.get('/category/sale', echartsController.echartsSale)
routerGoods.get('/category/favor', echartsController.echartsFavor)
routerGoods.get('/address/sale', echartsController.echartsAddressSale)//不同城市销量
routerGoods.get('/sale/top10', echartsController.echartsTop10)

export {routerGoods}
