import mongoose from "mongoose";

const MenuItemSchema = new mongoose.Schema({
    id: {type: Number, required: true},  // 所有层都有，required
    name: {type: String, required: true},  // 所有层都有，required
    type: {type: Number, required: true},  // 所有层都有，required
    url: {type: String, default: null},   // 权限项是 null
    icon: {type: String, default: null},   // 只有顶级有
    sort: {type: Number, default: null},   // 权限项是 null
    permission: {type: String, default: null},   // 只有权限有
    parentId: {type: Number, default: null},   // 顶级没有
    children: {type: [mongoose.Schema.Types.Mixed], default: null} // 异构容器
})

const menuModule = new mongoose.Schema({
    code: {type: Number, default: 0},
    data: {type: [MenuItemSchema], default: []}   // 数组元素类型 = MenuItemSchema
});

export default  mongoose.model('Menu', menuModule)