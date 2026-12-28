import mongoose from 'mongoose';

// console.log('md5 function:', md5);   // 看是否为函数
// console.log("userModule.mjs文件  ",'test md5:', md5('123')); // 看能否正常计算

//此处定义模型结构
const userSchema = new mongoose.Schema({
    code: {
        type: Number,
        default: 0
    },
    data: {
        token: {
            type: String,
            default: '',
        },
        id: {
            type: Number,
            required: true,
        },
        name: {
            type: String,         //数据类型
            required: true        //再创建对象时必须填入 的标志
        },
        enabled:{
            type: Number,
            default: 1
        },
        realname: {
            type: String,
            required: true
        },
        cellphone: {
            type: String,         //数据类型
            // required: true        //再创建对象时必须填入 的标志
        },
        password: {
            type: String,         //数据类型
            required: true,        //再创建对象时必须填入 的标志
            // set: value => md5(value),  //不对传来的密码进行加密
            // select: false          //查询时要不要发送此方面的数据(false为不发送)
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
        role: {
            id: {
                type: Number,
            },
            name: {
                type: String,
                default: '普通用户',
            },
            intro: {
                type: String,
                default: '普通权限'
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
        },
        department: {
            id: {
                type: Number,
            },
            name: {
                type: String,
                default: "总裁办"
            },
            parentId: {
                type: Number,
                default: null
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
            leader: {
                type: String,
                default: "coderwhy"
            }
        }
    }
})

export default mongoose.model('User', userSchema) //usersSchema是从另外一个文件中到处的数据结构对象