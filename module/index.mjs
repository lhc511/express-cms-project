import mongoose from 'mongoose';
import UserModule from './schema/userModule.mjs';
import SupperMenuModule from "./schema/menuModule.mjs";
import UserListShows from "./schema/userListShowScheme.mjs";
import roleListShow from "./schema/roleSchema.mjs";
import goodListShow from "./schema/goodsSchema.mjs";
import departmentListShow from "./schema/departmentSchema.mjs";

import goodAmounts from "./schema/echarts/goodsAmountsSchema.mjs";
import singleGoodCount from "./schema/echarts/singleGoodCount.mjs";
import singleGoodSale from "./schema/echarts/singleGoodSale.mjs";
import saleCountTop10 from "./schema/echarts/saleCountTop10.mjs";
import singleGoodFavor from "./schema/echarts/singleGoodFavor.mjs";
import differentCityCountData from "./schema/echarts/differentCityCountData.mjs";

export const mongoPath = 'mongodb://test:20051008li@127.0.0.1:27017/express-cms?authSource=admin'

async function main() {  //返回的对象是一个promise
    // await mongoose.connect(config.mongoPath)
    await mongoose.connect(mongoPath)
    //                              主机地址    端口   库名
}

main().then(res => {
    console.log('mongoDB load success')
}).catch(err => console.log('mongoDB load err'))

//此处导出所有模型
export default {
    UserModule,
    //此处mongoose.model('User', usersSchema)整体本身是一个对象，传入参数是一个符合定义的结构的对象，再save后可以写入到数据库
    SupperMenuModule,
    UserListShows,
    roleListShow,
    goodListShow,
    departmentListShow,

    goodAmounts,
    singleGoodCount,
    singleGoodSale,
    saleCountTop10,
    singleGoodFavor,
    differentCityCountData,
}

// //此处定义模型结构
// const user = new mongoose.Schema({
//     username: {
//         type: String,         //数据类型
//         required: true        //再创建对象时必须填入 的标志
//     },
//     age: {
//         type: Number,
//         required:
//             true
//     }
// })


// //此处用于操作集合(获取目标集合)，如果有则操作模型，没有则创建模型并在末尾添加一个 s 作名称(首字母大写->约定成俗规则)  第一个参数为:集合名字
// const userModel = mongoose.model('User', user)  //以user的结构为模板再mongodb创建一个叫 'Users' 集合，只有第一次创建

// const u = new userModel({username: "aaa", age: 18})
// // 使用上面创建的模型构造函数 userModel，实例化一个具体的文档对象。
// // {username: "aaa", age: 18}：要写入文档的初始数据，必须符合 user Schema 定义的字段和类型。
// // 返回的 u 是一个 Mongoose 文档实例，它拥有操作自身数据的方法（如 save()、remove() 等）。

// await u.save()
// // save() 需要通过网络将数据发送到 MongoDB 服务器，服务器执行写入后返回结果。这个过程是非阻塞的，如果不等待，代码会立即继续执行下一行，而此时数据可能还没有被保存到数据库中。
//
// //写完之后执行代码 node index.mjs 会将数据写到集合中