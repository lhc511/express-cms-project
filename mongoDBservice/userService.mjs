import DataModule from "../module/index.mjs";
import {createToken} from "../util/jwt.mjs";
import returnSearchInfo from "../util/returnSearchInfo.mjs";

const findUserByName = async name => {
    return await DataModule.UserModule.findOne({
        "data.name": name,
    });
};

const registerUser = async body => {
    // 自增 id
    const lastUser = await DataModule.UserModule.findOne().sort({"data.id": -1});
    const newId = lastUser?.data?.id ? lastUser.data.id + 1 : 1;

    //第一个User为导入的变量名称(可以是任意值)，第二个User是用于创建的真正的对象
    //以客户端的 请求体的数据为结构 创建一个符合要求的对象
    const userModel = new DataModule.UserModule({
        data: {
            id: newId,
            name: body.name,
            password: body.password,
            enable: 1,
            realname: body.realname ?? body.name,
            cellphone: body.cellphone ?? "12345678901",
            role: body.role ?? {id: 1, name: "普通用户", intro: "default"},
            department: body.department ?? {
                id: 1, name: "默认部门", parentId: newId, leader: "admin",

            },
        },
    });

    const dbBack = await userModel.save();  //保存模型到数据库
    return dbBack.toJSON();           //转成json对象
};

const login = async (name, password) => {
    //找到数据库中的数据
    let dbBack = await DataModule.UserModule.findOne({
        "data.name": name, //通过 . 访问嵌套的属性
        "data.password": password,
    });
    // .select('+password')
    // const dbBack = await User.User.findOne({email}).select('+password');
    // .select('+password') 的作用：  + 符号表示 显式包含 一个原本被 select: false 排除的字段。
    // console.log("dbBack",dbBack)
    if (!dbBack) {  //没找到数据直接结束
        return null;
    }

    // dbBack.token = jwt.sign(dbBack, '2aacc582-b550-461b-8336-b117cec6cf38')
    //将生成的token值存放在      对象的token属性中
    // console.log(dbBack);

    //数据库中的token不存在
    if (!dbBack.data.token) {
        //当 加密的目标值 和 key 相同时 加密出的token是一样的
        const token = await createToken({
            password: password,
        });
        // 2. 把 token 存到用户文档 —— 用 _id 定位,最稳
        await DataModule.UserModule.updateOne(
            {_id: dbBack._id},
            {$set: {"data.token": token}}
        );
    }

    return dbBack;
};

const getUserById = async UserId => {
    // findById:专门按 _id 查,等价于 findOne({ _id: xxx })
    //   Model.findById("6ad20ea65597daf0444c80cd");
    // findOne:按任意条件查
    //   Model.findOne({ "data.id": 1 });
    //   Model.findOne({ name: "aaaab" });
    return await DataModule.UserModule.findOne({"data.id": UserId});
};

const userlist = async searchCondition => {
    return await returnSearchInfo(searchCondition, DataModule.UserListShows)
};

const changeTargetInfo = async req => {
    const newData = {...req.body}
    newData.updatedAt = new Date();
    const userId = req.params.id;
    const role = await DataModule.roleListShow.findOne({id: newData.roleId})
    const department = await DataModule.departmentListShow.findOne({id: newData.departmentId})
    await DataModule.UserListShows.updateOne({id: userId}, {$set: newData})
    await DataModule.UserModule.updateOne({'data.id': userId}, {
        $set: {
            'data.name': newData.name,
            'data.realname': newData.realname,
            'data.cellphone': newData.cellphone,
            'data.updateAt': Date.now(),
            'data.role.id': newData.roleId,
            'data.role.name': role.field,
            'data.role.intro': role.intro,
            'data.department.id': newData.departmentId,
            'data.department.name': department.field,
        }
    })
}

const createNewUserData = async req => {
    const newData = {...req.body}
    const roleObj = await DataModule.roleListShow.findOne({id: newData.roleId})
    const departmentObj = await DataModule.departmentListShow.findOne({id: newData.departmentId})
    //将UserModule中的数据根据 data.id 倒叙排序 然后取第一条
    const lastUser = await DataModule.UserModule.findOne().sort({'data.id': -1})
    const lastUserId = lastUser.data.id ? lastUser.data.id + 1 : 1
    newData.id = lastUserId

    const userObj = {
        data: {
            id: lastUserId,                    // 自增 id
            name: newData.name,
            realname: newData.realname,
            cellphone: newData.cellphone,
            password: newData.password,
            role: {
                id: newData.roleId,
                name: roleObj.field,
                intro: roleObj.intro,
            },
            department: {
                id: newData.departmentId,
                name: departmentObj.field,
                parentId: null,
                leader: 'coderwhy',
            },
        },
    }
    // 丢弃多余字段 insertOne多于字段也插入
    await DataModule.UserListShows.create(newData)
    await DataModule.UserModule.create(userObj)
}

const deleteUserData = async userListCondition => {
    const id = userListCondition.id

    await DataModule.UserModule.deleteOne({'data.id': id})
    await DataModule.UserListShows.deleteOne(userListCondition)
};

export {
    findUserByName,
    registerUser,
    login,
    getUserById,
    userlist,
    changeTargetInfo,
    createNewUserData,
    deleteUserData,
};
