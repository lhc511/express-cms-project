import * as userService from "../mongoDBservice/userService.mjs";
import {verify} from "../util/jwt.mjs";
import {uuid} from "../config/config.mjs";

const userlist = async (req, res) => {
    try {
        const searchCondition = {...req.body}
        //查询数据
        const result = await userService.userlist(searchCondition)
        res.status(200).json({code: 0, data: result});
    } catch (err) {
        console.log(err);
        // res.json({ error: 'invalid token' });
        // 它等价于：
        //     res.set('Content-Type', 'application/json');
        //    res.send(JSON.stringify({ error: 'invalid token' }));
        res.status(500).json({error: err});
    }
    // res.send('/user-list')
};

const changeOneData = async (req, res) => {
    // console.log('req.body:',req.body)
    await userService.changeTargetInfo(req)
    res.status(200).json({});
}
const createNewData = async (req, res) => {
    await userService.createNewUserData(req)
    res.status(200).json({});
}
const deleteUserData = async (req, res) => {
    const userListCondition = {...req.params};

    await userService.deleteUserData(userListCondition)
    res.status(200).json({});
};

const register = async (req, res) => {
    try {
        const {name, password} = req.body;
        if (!name || !password) {
            return res.status(400).json({error: "用户名和密码不能为空"});
        }
        const isHasUser = await userService.findUserByName(name);
        // console.log(isHasUser);
        if (isHasUser) {
            return res.status(401).json({error: "user is already registered"});
        }

        const user = await userService.registerUser(req.body);
        // delete user.data.password;              // 不返回密码
        res.status(200).json({user});           //返回json对象
    } catch (err) {
        console.error("err:", err);
        res.status(500).json({error: err.message});
    }
};

//post方法
const login = async (req, res) => {
    // try {
    const {name, password} = req.body;
    //找到数据库中的目标用户给用户创建token
    let dbBack = await userService.login(name, password);
    if (!dbBack) {  //没找到数据直接结束
        console.log("password or username is incorrect");
        return res.status(401).json({error: "password or username is incorrect"});
    }
    try {
        await verify(dbBack.data.token, uuid)
    } catch (err) {
        //如果token过期重新创建token
        if (err.name === 'TokenExpiredError') {
            dbBack.data.token = '';
            await dbBack.save(); // 如果是普通对象就换成 Model.updateOne
            await userService.login(name, password);
            res.json({data:0});
        }
    }


    // 3. 返回给前端:顶层要有 id 和 token(前端 const {id,token} = loginResult.data)
    const userObj = dbBack.toJSON();
    // console.log("userObj:", userObj)

    // delete userObj.data.password;
    res.status(200).send(userObj);
    // } catch (err) {
    //     console.error("[login]", err);
    //     res.status(500).json({error: err.message});
    // }

    //客户端数据查询
};

const getUserLogin = async (req, res) => {
    // 请求形式	后端取值	你的情况
    // GET /users/1 (路径)	    req.params.id	✅ 就是这个
    // GET /users?id=1 (查询串)	req.query.id	❌
    // POST body {id:1}	    req.body.id	    ❌
    try {
        // console.log("getUserLogin执行了一次");
        const UserId = Number(req.params.id);
        // console.log(UserId);
        const dbBack = await userService.getUserById(UserId);
        // console.log("targetUser", dbBack)
        if (!dbBack) {
            return res.status(404).json({error: "user not found"});
        }
        // res.status(200).send(userObj);
        // console.log("userToken:",userToken)
        //前端本地存储 后端发来的token
        const isToken = req.headers.authorization;
        if (isToken) {
            const token = isToken.split("Bearer ")[1]
            try {
                await verify(token, uuid)
                // console.log("验证成功")
                const userObj = dbBack.toJSON();
                res.status(200).send(userObj);
            } catch (err) {
                res.status(401).json({data: 0});
            }

        } else {
            console.log("token is incorrect")
            return res.status(401).json({error: "token is incorrect"});
        }

    } catch (err) {
        console.error("[getUserLogin]", err);
        res.status(404).json({error: "request failed"});
    }
};

//iasdjhaiodhjaiosdh
export {
    register,
    login,
    getUserLogin,
    userlist,
    deleteUserData,
    changeOneData,
    createNewData,
};
