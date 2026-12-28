import mongoose from "mongoose";

const goodsSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true
    },
    name: {
        type: String,
        default: "商品1"
    },
    oldPrice: {
        type: Number,
        default: 125
    },
    newPrice: {
        type: Number,
        default: 100
    },
    desc: {
        type: String,
        default: "商品描述"
    },
    status: {
        type: Number,
        default: 1
    },
    imgUrl: {
        type: String,
        default: "待填入"
    },
    inventoryCount: {
        type: Number,
        default: 440
    },
    saleCount: {
        type: Number,
        default: 236
    },
    favorCount: {
        type: Number,
        default: 179
    },
    address: {
        type: String,
        default: "上海"
    },
    categoryId: {
        type: Number,
        default: 7
    },
    createAt: {
        type: Date,         //数据类型
        default: Date.now        //再创建对象时必须填入 的标志
    },
    updateAt: {
        type: Date,         //数据类型
        default: Date.now,        //创建文档时自动调用函数设置时间
        // required: true        //此处手动设置时间
    },
})

export default mongoose.model("goodsData", goodsSchema)
